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
  Save, 
  ArrowLeft,
  CheckCircle,
  Building,
  FileText,
  User,
  CreditCard,
  AlertTriangle
} from 'lucide-react';

interface TDS194CFormData {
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
  vendorType: 'individual' | 'company';
}

const TDS194CEntryForm = () => {
  const [formData, setFormData] = useState<TDS194CFormData>({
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
    tdsRate: 1, // Default for individual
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
    returnFiling: 'Auto',
    vendorType: 'individual'
  });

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

  const handleInputChange = (field: keyof TDS194CFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (field === 'grossAmount' || field === 'tdsRate' || field === 'vendorType') {
      setTimeout(calculateTDS, 100);
    }
  };

  const handleVendorTypeChange = (type: 'individual' | 'company') => {
    setFormData(prev => ({
      ...prev,
      vendorType: type,
      tdsRate: type === 'individual' ? 1 : 2
    }));
    setTimeout(calculateTDS, 100);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to TDS Dashboard
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📝 TDS Entry Form - Section 194C</h1>
            <p className="text-gray-600">Contractors & Sub-Contractors - Rate: 1% (Individual) / 2% (Company)</p>
          </div>
        </div>
      </div>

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
                  value="194C - Contractors & Sub-Contractors"
                  disabled
                  className="bg-gray-50"
                />
              </div>
              <div>
                <Label htmlFor="rate">Rate</Label>
                <Input 
                  id="rate"
                  value={`${formData.tdsRate}% (${formData.vendorType === 'individual' ? 'Individual' : 'Company'})`}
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
                    placeholder="ABC Construction Company Ltd."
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
                placeholder="123, Business Park, Mumbai-400001"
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
                  placeholder="abc@company.com"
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
                    placeholder="50000.00"
                  />
                  <Button variant="outline" size="sm" onClick={calculateTDS}>
                    <Calculator className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div>
                <Label htmlFor="tdsRate">TDS Rate</Label>
                <div className="flex space-x-2">
                  <Button 
                    variant={formData.vendorType === 'individual' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleVendorTypeChange('individual')}
                  >
                    1% (Individual)
                  </Button>
                  <Button 
                    variant={formData.vendorType === 'company' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => handleVendorTypeChange('company')}
                  >
                    2% (Company)
                  </Button>
                </div>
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
                  <option value="Civil Work">Civil Work</option>
                  <option value="Electrical Work">Electrical Work</option>
                  <option value="Plumbing Work">Plumbing Work</option>
                  <option value="Painting Work">Painting Work</option>
                  <option value="Carpentry Work">Carpentry Work</option>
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
                  placeholder="Monthly construction work for office building"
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
    </div>
  );
};

export default TDS194CEntryForm;
