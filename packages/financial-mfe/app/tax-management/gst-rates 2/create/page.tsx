'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  ArrowLeft, 
  Save, 
  X,
  Calendar,
  Info,
  Settings,
  AlertCircle
} from 'lucide-react';

interface GSTRateFormData {
  rateName: string;
  ratePercentage: number;
  rateType: 'CGST' | 'SGST' | 'IGST' | 'CESS';
  description: string;
  applicableFrom: string;
  applicableTo: string;
  isActive: boolean;
  isDefault: boolean;
  roundingMethod: 'round' | 'floor' | 'ceil';
  calculationMethod: 'percentage' | 'fixed';
  reverseCharge: boolean;
}

const CreateGSTRatePage = () => {
  const [formData, setFormData] = useState<GSTRateFormData>({
    rateName: '',
    ratePercentage: 0,
    rateType: 'CGST',
    description: '',
    applicableFrom: new Date().toISOString().split('T')[0],
    applicableTo: '',
    isActive: true,
    isDefault: false,
    roundingMethod: 'round',
    calculationMethod: 'percentage',
    reverseCharge: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof GSTRateFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      })
  )
};

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.rateName.trim()) {
      newErrors.rateName = 'Rate name is required';
    }

    if (formData.ratePercentage < 0 || formData.ratePercentage > 100) {
      newErrors.ratePercentage = 'Rate percentage must be between 0 and 100';
    }

    if (!formData.applicableFrom) {
      newErrors.applicableFrom = 'Applicable from date is required';
    }

    if (formData.applicableTo && formData.applicableTo < formData.applicableFrom) {
      newErrors.applicableTo = 'Applicable to date must be after applicable from date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Handle success
      console.log('GST Rate created:', formData);
      // Redirect or show success message
    } catch (error) {
      console.error('Error creating GST rate:', error);
    } finally {
      setIsSubmitting(false
  )
};

  const rateTypeOptions = [
    { value: 'CGST', label: 'Central GST' },
    { value: 'SGST', label: 'State GST' },
    { value: 'IGST', label: 'Integrated GST' },
    { value: 'CESS', label: 'Compensation Cess' }
  ];

  const roundingMethodOptions = [
    { value: 'round', label: 'Round to 2 decimals' },
    { value: 'floor', label: 'Round down' },
    { value: 'ceil', label: 'Round up' }
  ];

  const calculationMethodOptions = [
    { value: 'percentage', label: 'Percentage' },
    { value: 'fixed', label: 'Fixed Amount' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
  )
}