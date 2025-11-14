'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import BackButton from '@/components/ui/back-button';
import { 
  Save,
  Send,
  X,
  Upload,
  Calculator,
  Building2,
  CreditCard,
  FileText,
  DollarSign,
  Calendar,
  User,
  MapPin,
  Phone,
  Mail,
  Plus,
  Trash2
} from 'lucide-react';

interface ExpenseCategory {
  id: string;
  name: string;
  code: string;
  icon: React.ReactNode;
  taxRate: number;
}

interface Vendor {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  icon: React.ReactNode;
}

interface Attachment {
  id: string;
  name: string;
  size: string;
  type: string;
}

export default function ExpenseSubmissionForm() {
  const [formData, setFormData] = useState({
    expenseNumber: 'EXP-2024-001',
    employee: 'John Doe',
    department: 'IT Department',
    submissionDate: '2024-01-15',
    dueDate: '2024-01-22',
    category: '',
    amount: '',
    currency: 'INR',
    description: '',
    vendor: '',
    invoiceNumber: '',
    invoiceDate: '',
    purchaseOrder: '',
    paymentMethod: '',
    paymentDate: '',
    paymentReference: '',
    taxExempt: false
  });

  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [showVendorForm, setShowVendorForm] = useState(false);

  const categories: ExpenseCategory[] = [
    { id: '1', name: 'Office Rent', code: 'RENT', icon: <Building2 className="h-4 w-4" />, taxRate: 0 },
    { id: '2', name: 'Utilities', code: 'UTIL', icon: <FileText className="h-4 w-4" />, taxRate: 18 },
    { id: '3', name: 'Salaries', code: 'SAL', icon: <User className="h-4 w-4" />, taxRate: 0 },
    { id: '4', name: 'Equipment', code: 'EQP', icon: <FileText className="h-4 w-4" />, taxRate: 18 },
    { id: '5', name: 'Travel', code: 'TRV', icon: <FileText className="h-4 w-4" />, taxRate: 18 },
    { id: '6', name: 'Communication', code: 'COMM', icon: <Phone className="h-4 w-4" />, taxRate: 18 },
    { id: '7', name: 'Medical', code: 'MED', icon: <FileText className="h-4 w-4" />, taxRate: 0 },
    { id: '8', name: 'Training', code: 'TRG', icon: <FileText className="h-4 w-4" />, taxRate: 18 },
    { id: '9', name: 'Meals', code: 'MEAL', icon: <FileText className="h-4 w-4" />, taxRate: 18 },
    { id: '10', name: 'Marketing', code: 'MKT', icon: <FileText className="h-4 w-4" />, taxRate: 18 },
    { id: '11', name: 'Maintenance', code: 'MAINT', icon: <FileText className="h-4 w-4" />, taxRate: 18 },
    { id: '12', name: 'Supplies', code: 'SUP', icon: <FileText className="h-4 w-4" />, taxRate: 18 },
    { id: '13', name: 'Other', code: 'OTH', icon: <FileText className="h-4 w-4" />, taxRate: 18 }
  ];

  const vendors: Vendor[] = [
    {
      id: '1',
      name: 'ABC Office Supplies Pvt Ltd',
      contactPerson: 'Rajesh Kumar',
      email: 'contact@abcoffice.com',
      phone: '+91-9876543210',
      address: 'Mumbai, Maharashtra'
    },
    {
      id: '2',
      name: 'XYZ Equipment Company',
      contactPerson: 'Priya Sharma',
      email: 'sales@xyzequipment.com',
      phone: '+91-9876543211',
      address: 'Delhi, NCR'
    },
    {
      id: '3',
      name: 'Quick Travel Services',
      contactPerson: 'Amit Singh',
      email: 'bookings@quicktravel.com',
      phone: '+91-9876543212',
      address: 'Bangalore, Karnataka'
    }
  ];

  const paymentMethods: PaymentMethod[] = [
    { id: '1', name: 'Company Credit Card', icon: <CreditCard className="h-4 w-4" /> },
    { id: '2', name: 'Bank Transfer', icon: <Building2 className="h-4 w-4" /> },
    { id: '3', name: 'Cash', icon: <DollarSign className="h-4 w-4" /> },
    { id: '4', name: 'UPI Payment', icon: <FileText className="h-4 w-4" /> },
    { id: '5', name: 'Cheque', icon: <FileText className="h-4 w-4" /> },
    { id: '6', name: 'Personal Card', icon: <CreditCard className="h-4 w-4" /> }
  ];

  const selectedCategory = categories.find(cat => cat.id === formData.category);
  const baseAmount = parseFloat(formData.amount) || 0;
  const taxRate = selectedCategory?.taxRate || 0;
  const taxAmount = (baseAmount * taxRate) / 100;
  const totalAmount = baseAmount + taxAmount;

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newAttachments: Attachment[] = Array.from(files).map((file, index) => ({
        id: `attachment-${Date.now()}-${index}`,
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        type: file.type
      }));
      setAttachments(prev => [...prev, ...newAttachments]);
    }
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(att => att.id !== id));
  };

  const handleSubmit = () => {
    console.log('Submitting expense:', formData);
    alert('Expense submitted successfully!');
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', formData);
    alert('Draft saved successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <BackButton href="/expenses" label="Back to Expenses" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2 sm:gap-3">
                  <Upload className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-green-600 dark:text-green-400" />
                  Submit Expense
                </h1>
              </div>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button 
                variant="outline"
                onClick={handleSaveDraft}
                className="flex-1 sm:flex-initial bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                <Save className="h-4 w-4 mr-2" />
                <span className="text-sm sm:text-base">Save Draft</span>
              </Button>
              <Button 
                onClick={handleSubmit}
                className="flex-1 sm:flex-initial bg-green-600 hover:bg-green-700 text-white"
              >
                <Send className="h-4 w-4 mr-2" />
                <span className="text-sm sm:text-base">Submit</span>
              </Button>
            </div>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Submit a new expense for approval
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Basic Information */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Expense Category</Label>
                    <select
                      value={formData.category}
                      onChange={(e) => handleInputChange('category', e.target.value)}
                      className="w-full mt-1 px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
                    >
                      <option value="">Select Category</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Amount</Label>
                    <Input
                      type="number"
                      value={formData.amount}
                      onChange={(e) => handleInputChange('amount', e.target.value)}
                      placeholder="0.00"
                      className="mt-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Description</Label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    rows={3}
                    className="w-full mt-1 px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
                    placeholder="Enter expense description..."
                  />
                </div>
              </CardContent>
            </Card>

            {/* Vendor Information */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Vendor Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Vendor</Label>
                    <select
                      value={formData.vendor}
                      onChange={(e) => handleInputChange('vendor', e.target.value)}
                      className="w-full mt-1 px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
                    >
                      <option value="">Select Vendor</option>
                      {vendors.map(vendor => (
                        <option key={vendor.id} value={vendor.id}>{vendor.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Invoice Number</Label>
                    <Input
                      type="text"
                      value={formData.invoiceNumber}
                      onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
                      className="mt-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                      placeholder="INV-2024-001"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Invoice Date</Label>
                  <Input
                    type="date"
                    value={formData.invoiceDate}
                    onChange={(e) => handleInputChange('invoiceDate', e.target.value)}
                    className="mt-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Payment Information */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Payment Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Payment Method</Label>
                    <select
                      value={formData.paymentMethod}
                      onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                      className="w-full mt-1 px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
                    >
                      <option value="">Select Payment Method</option>
                      {paymentMethods.map(method => (
                        <option key={method.id} value={method.id}>{method.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Payment Date</Label>
                    <Input
                      type="date"
                      value={formData.paymentDate}
                      onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                      className="mt-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Payment Reference</Label>
                  <Input
                    type="text"
                    value={formData.paymentReference}
                    onChange={(e) => handleInputChange('paymentReference', e.target.value)}
                    className="mt-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    placeholder="TXN-123456789"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Attachments */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Attachments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 sm:p-6 text-center">
                  <Upload className="h-8 w-8 sm:h-10 sm:w-10 mx-auto mb-2 text-gray-400" />
                  <Label htmlFor="file-upload" className="cursor-pointer">
                    <span className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 hover:underline">Click to upload</span>
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400"> or drag and drop</span>
                  </Label>
                  <Input
                    id="file-upload"
                    type="file"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">PNG, JPG, PDF up to 10MB</p>
                </div>
                {attachments.length > 0 && (
                  <div className="space-y-2">
                    {attachments.map(att => (
                      <div key={att.id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded">
                        <span className="text-xs sm:text-sm text-gray-900 dark:text-white">{att.name}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeAttachment(att.id)}
                          className="h-6 w-6 p-0 hover:bg-red-100 dark:hover:bg-red-900/30"
                        >
                          <X className="h-4 w-4 text-red-600 dark:text-red-400" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Summary Sidebar */}
          <div className="space-y-4 sm:space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg sticky top-4">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Expense Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Base Amount</span>
                    <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                      ₹{baseAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  {taxRate > 0 && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Tax ({taxRate}%)</span>
                        <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                          ₹{taxAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    </>
                  )}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">Total Amount</span>
                      <span className="text-lg sm:text-xl font-bold text-green-600 dark:text-green-400">
                        ₹{totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Checkbox
                    id="taxExempt"
                    checked={formData.taxExempt}
                    onCheckedChange={(checked) => handleInputChange('taxExempt', checked as boolean)}
                  />
                  <Label htmlFor="taxExempt" className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                    Tax Exempt
                  </Label>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}