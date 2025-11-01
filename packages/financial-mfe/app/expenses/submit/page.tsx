'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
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

const ExpenseSubmissionForm = () => {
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
    // Handle form submission logic here
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', formData);
    // Handle save draft logic here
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

const ExpenseSubmissionForm = () => {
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
    // Handle form submission logic here
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', formData);
    // Handle save draft logic here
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
            <h1 className="text-3xl font-bold text-gray-900">💰 New Expense Submission</h1>
            <p className="text-gray-600 mt-2">Submit a new expense for approval</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Basic Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expense Number</label>
                <input
                  type="text"
                  value={formData.expenseNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee</label>
                <input
                  type="text"
                  value={formData.employee}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <input
                  type="text"
                  value={formData.department}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Submission Date</label>
                <input
                  type="date"
                  value={formData.submissionDate}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expense Details */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">💰 Expense Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleInputChange('category', category.id)}
                    className={`p-3 border rounded-lg text-left transition-colors ${
                      formData.category === category.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {category.icon}
                      <span className="text-sm font-medium">{category.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">₹</span>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select
                  value={formData.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter detailed description of expense..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Vendor Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🏢 Vendor Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vendor</label>
              <div className="space-y-2">
                <select
                  value={formData.vendor}
                  onChange={(e) => handleInputChange('vendor', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Vendor</option>
                  {vendors.map((vendor) => (
                    <option key={vendor.id} value={vendor.id}>
                      {vendor.name}
                    </option>
                  ))}
                </select>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowVendorForm(!showVendorForm)}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Vendor
                </Button>
              </div>
            </div>

            {showVendorForm && (
              <div className="p-4 bg-gray-50 rounded-lg space-y-4">
                <h4 className="font-medium text-gray-900">Add New Vendor</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Company Name"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Contact Person"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    className="px-3 py-2 border border-gray-300 rounded-md md:col-span-2"
                  />
                </div>
                <div className="flex space-x-2">
                  <Button size="sm">Save Vendor</Button>
                  <Button size="sm" variant="outline" onClick={() => setShowVendorForm(false)}>Cancel</Button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Number</label>
                <input
                  type="text"
                  value={formData.invoiceNumber}
                  onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="INV-2024-001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Date</label>
                <input
                  type="date"
                  value={formData.invoiceDate}
                  onChange={(e) => handleInputChange('invoiceDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Order (Optional)</label>
                <input
                  type="text"
                  value={formData.purchaseOrder}
                  onChange={(e) => handleInputChange('purchaseOrder', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="PO-2024-001"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">💳 Payment Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => handleInputChange('paymentMethod', method.id)}
                    className={`p-3 border rounded-lg text-left transition-colors ${
                      formData.paymentMethod === method.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {method.icon}
                      <span className="text-sm font-medium">{method.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Date</label>
                <input
                  type="date"
                  value={formData.paymentDate}
                  onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reference Number</label>
                <input
                  type="text"
                  value={formData.paymentReference}
                  onChange={(e) => handleInputChange('paymentReference', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="TXN-123456789"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attachments */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📎 Attachments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 mb-2">Upload Receipts/Invoices</p>
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
              >
                Choose Files
              </label>
            </div>

            {attachments.length > 0 && (
              <div className="space-y-2">
                {attachments.map((attachment) => (
                  <div key={attachment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{attachment.name}</p>
                        <p className="text-xs text-gray-500">{attachment.size}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeAttachment(attachment.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tax Calculation */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🧮 Tax Calculation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Base Amount:</span>
                <span className="font-medium">₹{baseAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GST ({taxRate}%):</span>
                <span className="font-medium">₹{taxAmount.toLocaleString()}</span>
              </div>
              <div className="border-t pt-2 flex justify-between">
                <span className="font-semibold text-gray-900">Total Amount:</span>
                <span className="font-bold text-lg">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="taxExempt"
                checked={formData.taxExempt}
                onChange={(e) => handleInputChange('taxExempt', e.target.checked)}
                className="rounded border-gray-300"
              />
              <label htmlFor="taxExempt" className="text-sm text-gray-700">
                Tax Exempt (Check if tax exempt)
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Approval Workflow */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Approval Workflow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 1: Department Head (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 2: Finance Manager (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 3: CFO (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Level 4: CEO (Auto-assigned for amounts &gt; ₹50,000)</span>
                <Badge className="bg-gray-100 text-gray-800">
                  {totalAmount > 50000 ? 'Required' : 'Not Required'}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Level 5: Board (Auto-assigned for amounts &gt; ₹1,00,000)</span>
                <Badge className="bg-gray-100 text-gray-800">
                  {totalAmount > 100000 ? 'Required' : 'Not Required'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4 pb-8">
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button variant="outline">
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700">
            <Send className="h-4 w-4 mr-2" />
            Submit for Approval
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseSubmissionForm;

          <div>
            <h1 className="text-3xl font-bold text-gray-900">💰 New Expense Submission</h1>
            <p className="text-gray-600 mt-2">Submit a new expense for approval</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Basic Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expense Number</label>
                <input
                  type="text"
                  value={formData.expenseNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee</label>
                <input
                  type="text"
                  value={formData.employee}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <input
                  type="text"
                  value={formData.department}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Submission Date</label>
                <input
                  type="date"
                  value={formData.submissionDate}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expense Details */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">💰 Expense Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleInputChange('category', category.id)}
                    className={`p-3 border rounded-lg text-left transition-colors ${
                      formData.category === category.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {category.icon}
                      <span className="text-sm font-medium">{category.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">₹</span>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select
                  value={formData.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter detailed description of expense..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Vendor Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🏢 Vendor Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vendor</label>
              <div className="space-y-2">
                <select
                  value={formData.vendor}
                  onChange={(e) => handleInputChange('vendor', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Vendor</option>
                  {vendors.map((vendor) => (
                    <option key={vendor.id} value={vendor.id}>
                      {vendor.name}
                    </option>
                  ))}
                </select>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowVendorForm(!showVendorForm)}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Vendor
                </Button>
              </div>
            </div>

            {showVendorForm && (
              <div className="p-4 bg-gray-50 rounded-lg space-y-4">
                <h4 className="font-medium text-gray-900">Add New Vendor</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Company Name"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Contact Person"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    className="px-3 py-2 border border-gray-300 rounded-md md:col-span-2"
                  />
                </div>
                <div className="flex space-x-2">
                  'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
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

const ExpenseSubmissionForm = () => {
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
    // Handle form submission logic here
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', formData);
    // Handle save draft logic here
  };

  
  const handleSaveVendor = () => {
    console.log('Save Vendor clicked');
    // TODO: Implement Save Vendor functionality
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
            <h1 className="text-3xl font-bold text-gray-900">💰 New Expense Submission</h1>
            <p className="text-gray-600 mt-2">Submit a new expense for approval</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Basic Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expense Number</label>
                <input
                  type="text"
                  value={formData.expenseNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee</label>
                <input
                  type="text"
                  value={formData.employee}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <input
                  type="text"
                  value={formData.department}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Submission Date</label>
                <input
                  type="date"
                  value={formData.submissionDate}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expense Details */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">💰 Expense Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleInputChange('category', category.id)}
                    className={`p-3 border rounded-lg text-left transition-colors ${
                      formData.category === category.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {category.icon}
                      <span className="text-sm font-medium">{category.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">₹</span>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select
                  value={formData.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter detailed description of expense..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Vendor Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🏢 Vendor Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vendor</label>
              <div className="space-y-2">
                <select
                  value={formData.vendor}
                  onChange={(e) => handleInputChange('vendor', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Vendor</option>
                  {vendors.map((vendor) => (
                    <option key={vendor.id} value={vendor.id}>
                      {vendor.name}
                    </option>
                  ))}
                </select>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowVendorForm(!showVendorForm)}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Vendor
                </Button>
              </div>
            </div>

            {showVendorForm && (
              <div className="p-4 bg-gray-50 rounded-lg space-y-4">
                <h4 className="font-medium text-gray-900">Add New Vendor</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Company Name"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Contact Person"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    className="px-3 py-2 border border-gray-300 rounded-md md:col-span-2"
                  />
                </div>
                <div className="flex space-x-2">
                  <Buttonsize="sm" onClick={handleSaveVendor}>Save Vendor</Button>
                  <Button size="sm" variant="outline" onClick={() => setShowVendorForm(false)}>Cancel</Button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Number</label>
                <input
                  type="text"
                  value={formData.invoiceNumber}
                  onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="INV-2024-001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Date</label>
                <input
                  type="date"
                  value={formData.invoiceDate}
                  onChange={(e) => handleInputChange('invoiceDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Order (Optional)</label>
                <input
                  type="text"
                  value={formData.purchaseOrder}
                  onChange={(e) => handleInputChange('purchaseOrder', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="PO-2024-001"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">💳 Payment Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => handleInputChange('paymentMethod', method.id)}
                    className={`p-3 border rounded-lg text-left transition-colors ${
                      formData.paymentMethod === method.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {method.icon}
                      <span className="text-sm font-medium">{method.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Date</label>
                <input
                  type="date"
                  value={formData.paymentDate}
                  onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reference Number</label>
                <input
                  type="text"
                  value={formData.paymentReference}
                  onChange={(e) => handleInputChange('paymentReference', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="TXN-123456789"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attachments */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📎 Attachments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 mb-2">Upload Receipts/Invoices</p>
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
              >
                Choose Files
              </label>
            </div>

            {attachments.length > 0 && (
              <div className="space-y-2">
                {attachments.map((attachment) => (
                  <div key={attachment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{attachment.name}</p>
                        <p className="text-xs text-gray-500">{attachment.size}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeAttachment(attachment.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tax Calculation */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🧮 Tax Calculation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Base Amount:</span>
                <span className="font-medium">₹{baseAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GST ({taxRate}%):</span>
                <span className="font-medium">₹{taxAmount.toLocaleString()}</span>
              </div>
              <div className="border-t pt-2 flex justify-between">
                <span className="font-semibold text-gray-900">Total Amount:</span>
                <span className="font-bold text-lg">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="taxExempt"
                checked={formData.taxExempt}
                onChange={(e) => handleInputChange('taxExempt', e.target.checked)}
                className="rounded border-gray-300"
              />
              <label htmlFor="taxExempt" className="text-sm text-gray-700">
                Tax Exempt (Check if tax exempt)
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Approval Workflow */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Approval Workflow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 1: Department Head (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 2: Finance Manager (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 3: CFO (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Level 4: CEO (Auto-assigned for amounts &gt; ₹50,000)</span>
                <Badge className="bg-gray-100 text-gray-800">
                  {totalAmount > 50000 ? 'Required' : 'Not Required'}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Level 5: Board (Auto-assigned for amounts &gt; ₹1,00,000)</span>
                <Badge className="bg-gray-100 text-gray-800">
                  {totalAmount > 100000 ? 'Required' : 'Not Required'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4 pb-8">
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button variant="outline">
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700">
            <Send className="h-4 w-4 mr-2" />
            Submit for Approval
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseSubmissionForm;

                  <Button size="sm" variant="outline" onClick={() => setShowVendorForm(false)}>Cancel</Button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Number</label>
                <input
                  type="text"
                  value={formData.invoiceNumber}
                  onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="INV-2024-001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Date</label>
                <input
                  type="date"
                  value={formData.invoiceDate}
                  onChange={(e) => handleInputChange('invoiceDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Order (Optional)</label>
                <input
                  type="text"
                  value={formData.purchaseOrder}
                  onChange={(e) => handleInputChange('purchaseOrder', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="PO-2024-001"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">💳 Payment Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => handleInputChange('paymentMethod', method.id)}
                    className={`p-3 border rounded-lg text-left transition-colors ${
                      formData.paymentMethod === method.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {method.icon}
                      <span className="text-sm font-medium">{method.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Date</label>
                <input
                  type="date"
                  value={formData.paymentDate}
                  onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reference Number</label>
                <input
                  type="text"
                  value={formData.paymentReference}
                  onChange={(e) => handleInputChange('paymentReference', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="TXN-123456789"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attachments */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📎 Attachments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 mb-2">Upload Receipts/Invoices</p>
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
              >
                Choose Files
              </label>
            </div>

            {attachments.length > 0 && (
              <div className="space-y-2">
                {attachments.map((attachment) => (
                  <div key={attachment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{attachment.name}</p>
                        <p className="text-xs text-gray-500">{attachment.size}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeAttachment(attachment.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tax Calculation */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🧮 Tax Calculation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Base Amount:</span>
                <span className="font-medium">₹{baseAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GST ({taxRate}%):</span>
                <span className="font-medium">₹{taxAmount.toLocaleString()}</span>
              </div>
              <div className="border-t pt-2 flex justify-between">
                <span className="font-semibold text-gray-900">Total Amount:</span>
                <span className="font-bold text-lg">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="taxExempt"
                checked={formData.taxExempt}
                onChange={(e) => handleInputChange('taxExempt', e.target.checked)}
                className="rounded border-gray-300"
              />
              <label htmlFor="taxExempt" className="text-sm text-gray-700">
                Tax Exempt (Check if tax exempt)
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Approval Workflow */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Approval Workflow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 1: Department Head (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 2: Finance Manager (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 3: CFO (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Level 4: CEO (Auto-assigned for amounts &gt; ₹50,000)</span>
                <Badge className="bg-gray-100 text-gray-800">
                  {totalAmount > 50000 ? 'Required' : 'Not Required'}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Level 5: Board (Auto-assigned for amounts &gt; ₹1,00,000)</span>
                <Badge className="bg-gray-100 text-gray-800">
                  {totalAmount > 100000 ? 'Required' : 'Not Required'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4 pb-8">
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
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

const ExpenseSubmissionForm = () => {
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
    // Handle form submission logic here
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', formData);
    // Handle save draft logic here
  };

  
  const handleXclassNameh4w4mr2Cancel = () => {
    console.log('<X className="h-4 w-4 mr-2" />
            Cancel clicked');
    // TODO: Implement <X className="h-4 w-4 mr-2" />
            Cancel functionality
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
            <h1 className="text-3xl font-bold text-gray-900">💰 New Expense Submission</h1>
            <p className="text-gray-600 mt-2">Submit a new expense for approval</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Basic Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expense Number</label>
                <input
                  type="text"
                  value={formData.expenseNumber}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee</label>
                <input
                  type="text"
                  value={formData.employee}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <input
                  type="text"
                  value={formData.department}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Submission Date</label>
                <input
                  type="date"
                  value={formData.submissionDate}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Expense Details */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">💰 Expense Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleInputChange('category', category.id)}
                    className={`p-3 border rounded-lg text-left transition-colors ${
                      formData.category === category.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {category.icon}
                      <span className="text-sm font-medium">{category.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Amount</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">₹</span>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select
                  value={formData.currency}
                  onChange={(e) => handleInputChange('currency', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="INR">INR</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter detailed description of expense..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Vendor Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🏢 Vendor Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vendor</label>
              <div className="space-y-2">
                <select
                  value={formData.vendor}
                  onChange={(e) => handleInputChange('vendor', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Vendor</option>
                  {vendors.map((vendor) => (
                    <option key={vendor.id} value={vendor.id}>
                      {vendor.name}
                    </option>
                  ))}
                </select>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowVendorForm(!showVendorForm)}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Vendor
                </Button>
              </div>
            </div>

            {showVendorForm && (
              <div className="p-4 bg-gray-50 rounded-lg space-y-4">
                <h4 className="font-medium text-gray-900">Add New Vendor</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Company Name"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Contact Person"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    className="px-3 py-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    className="px-3 py-2 border border-gray-300 rounded-md md:col-span-2"
                  />
                </div>
                <div className="flex space-x-2">
                  <Button size="sm">Save Vendor</Button>
                  <Button size="sm" variant="outline" onClick={() => setShowVendorForm(false)}>Cancel</Button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Number</label>
                <input
                  type="text"
                  value={formData.invoiceNumber}
                  onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="INV-2024-001"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Invoice Date</label>
                <input
                  type="date"
                  value={formData.invoiceDate}
                  onChange={(e) => handleInputChange('invoiceDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Purchase Order (Optional)</label>
                <input
                  type="text"
                  value={formData.purchaseOrder}
                  onChange={(e) => handleInputChange('purchaseOrder', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="PO-2024-001"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Information */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">💳 Payment Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => handleInputChange('paymentMethod', method.id)}
                    className={`p-3 border rounded-lg text-left transition-colors ${
                      formData.paymentMethod === method.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {method.icon}
                      <span className="text-sm font-medium">{method.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Date</label>
                <input
                  type="date"
                  value={formData.paymentDate}
                  onChange={(e) => handleInputChange('paymentDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reference Number</label>
                <input
                  type="text"
                  value={formData.paymentReference}
                  onChange={(e) => handleInputChange('paymentReference', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="TXN-123456789"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Attachments */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📎 Attachments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 mb-2">Upload Receipts/Invoices</p>
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
              >
                Choose Files
              </label>
            </div>

            {attachments.length > 0 && (
              <div className="space-y-2">
                {attachments.map((attachment) => (
                  <div key={attachment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{attachment.name}</p>
                        <p className="text-xs text-gray-500">{attachment.size}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeAttachment(attachment.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Tax Calculation */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🧮 Tax Calculation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Base Amount:</span>
                <span className="font-medium">₹{baseAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GST ({taxRate}%):</span>
                <span className="font-medium">₹{taxAmount.toLocaleString()}</span>
              </div>
              <div className="border-t pt-2 flex justify-between">
                <span className="font-semibold text-gray-900">Total Amount:</span>
                <span className="font-bold text-lg">₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="taxExempt"
                checked={formData.taxExempt}
                onChange={(e) => handleInputChange('taxExempt', e.target.checked)}
                className="rounded border-gray-300"
              />
              <label htmlFor="taxExempt" className="text-sm text-gray-700">
                Tax Exempt (Check if tax exempt)
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Approval Workflow */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Approval Workflow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 1: Department Head (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 2: Finance Manager (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Level 3: CFO (Auto-assigned)</span>
                <Badge className="bg-blue-100 text-blue-800">Auto</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Level 4: CEO (Auto-assigned for amounts &gt; ₹50,000)</span>
                <Badge className="bg-gray-100 text-gray-800">
                  {totalAmount > 50000 ? 'Required' : 'Not Required'}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Level 5: Board (Auto-assigned for amounts &gt; ₹1,00,000)</span>
                <Badge className="bg-gray-100 text-gray-800">
                  {totalAmount > 100000 ? 'Required' : 'Not Required'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4 pb-8">
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Buttonvariant="outline" onClick={handleXclassNameh4w4mr2Cancel}>
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700">
            <Send className="h-4 w-4 mr-2" />
            Submit for Approval
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseSubmissionForm;

          <Button onClick={handleSubmit} className="bg-blue-600 hover:bg-blue-700">
            <Send className="h-4 w-4 mr-2" />
            Submit for Approval
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseSubmissionForm;
