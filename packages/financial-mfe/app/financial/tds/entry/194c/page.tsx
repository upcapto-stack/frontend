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
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">TDS 194C Entry</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage TDS 194C entries</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>TDS 194C Entry</CardTitle>
          <CardDescription>Manage TDS 194C entries</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 dark:text-gray-400">TDS 194C entry content goes here</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default TDS194CEntryForm;