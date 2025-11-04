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
      }));
    }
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
      setIsSubmitting(false);
    }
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
            <Button
              variant="ghost"
              onClick={() => window.history.back()}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Create GST Rate</h1>
              <p className="text-gray-600 mt-1">Configure a new GST rate for tax calculations</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Rate Information</CardTitle>
              <CardDescription>Enter basic GST rate details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="rateName">Rate Name *</Label>
                  <Input
                    id="rateName"
                    value={formData.rateName}
                    onChange={(e) => handleInputChange('rateName', e.target.value)}
                    placeholder="e.g., CGST Standard"
                    className={errors.rateName ? 'border-red-500' : ''}
                  />
                  {errors.rateName && (
                    <p className="text-sm text-red-500 mt-1">{errors.rateName}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="rateType">Rate Type *</Label>
                  <select
                    id="rateType"
                    value={formData.rateType}
                    onChange={(e) => handleInputChange('rateType', e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {rateTypeOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="ratePercentage">Rate Percentage *</Label>
                  <Input
                    id="ratePercentage"
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    value={formData.ratePercentage}
                    onChange={(e) => handleInputChange('ratePercentage', parseFloat(e.target.value) || 0)}
                    placeholder="e.g., 9.00"
                    className={errors.ratePercentage ? 'border-red-500' : ''}
                  />
                  {errors.ratePercentage && (
                    <p className="text-sm text-red-500 mt-1">{errors.ratePercentage}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="calculationMethod">Calculation Method</Label>
                  <select
                    id="calculationMethod"
                    value={formData.calculationMethod}
                    onChange={(e) => handleInputChange('calculationMethod', e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {calculationMethodOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="applicableFrom">Applicable From *</Label>
                  <Input
                    id="applicableFrom"
                    type="date"
                    value={formData.applicableFrom}
                    onChange={(e) => handleInputChange('applicableFrom', e.target.value)}
                    className={errors.applicableFrom ? 'border-red-500' : ''}
                  />
                  {errors.applicableFrom && (
                    <p className="text-sm text-red-500 mt-1">{errors.applicableFrom}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="applicableTo">Applicable To (Optional)</Label>
                  <Input
                    id="applicableTo"
                    type="date"
                    value={formData.applicableTo}
                    onChange={(e) => handleInputChange('applicableTo', e.target.value)}
                    className={errors.applicableTo ? 'border-red-500' : ''}
                  />
                  {errors.applicableTo && (
                    <p className="text-sm text-red-500 mt-1">{errors.applicableTo}</p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter rate description..."
                />
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Additional Settings</CardTitle>
              <CardDescription>Configure rounding and other options</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="roundingMethod">Rounding Method</Label>
                <select
                  id="roundingMethod"
                  value={formData.roundingMethod}
                  onChange={(e) => handleInputChange('roundingMethod', e.target.value as any)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {roundingMethodOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleInputChange('isActive', e.target.checked)}
                    className="rounded"
                  />
                  <span>Active</span>
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.isDefault}
                    onChange={(e) => handleInputChange('isDefault', e.target.checked)}
                    className="rounded"
                  />
                  <span>Set as Default</span>
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.reverseCharge}
                    onChange={(e) => handleInputChange('reverseCharge', e.target.checked)}
                    className="rounded"
                  />
                  <span>Reverse Charge Applicable</span>
                </label>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => window.history.back()}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              {isSubmitting ? 'Creating...' : 'Create GST Rate'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateGSTRatePage;