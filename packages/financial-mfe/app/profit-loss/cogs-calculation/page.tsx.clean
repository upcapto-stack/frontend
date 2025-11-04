'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Calculator, 
  TrendingUp, 
  TrendingDown, 
  Plus,
  Eye,
  Edit,
  BarChart3,
  Package,
  Users,
  Settings,
  Factory
} from 'lucide-react';

interface COGSMetrics {
  totalCOGS: number;
  rawMaterials: number;
  laborCosts: number;
  overhead: number;
  cogsPercentage: number;
  cogsPerUnit: number;
  cogsGrowth: number;
  cogsEfficiency: number;
}

interface COGSEntry {
  id: string;
  category: 'raw_materials' | 'labor' | 'overhead' | 'other';
  amount: number;
  description: string;
  product: string;
  quantity: number;
  unitCost: number;
}

interface COGSBreakdown {
  category: string;
  amount: number;
  percentage: number;
  growth: number;
}

const COGSCalculation = () => {
  const [metrics, setMetrics] = useState<COGSMetrics>({
    totalCOGS: 6300000,
    rawMaterials: 3800000,
    laborCosts: 1500000,
    overhead: 1000000,
    cogsPercentage: 34.1,
    cogsPerUnit: 315,
    cogsGrowth: 8.2,
    cogsEfficiency: 92.5
  });

  const [cogsEntries, setCogsEntries] = useState<COGSEntry[]>([]);
  const [cogsBreakdown, setCogsBreakdown] = useState<COGSBreakdown[]>([
    { category: 'Raw Materials', amount: 3800000, percentage: 60.3, growth: 12.5 },
    { category: 'Labor Costs', amount: 1500000, percentage: 23.8, growth: 5.2 },
    { category: 'Overhead', amount: 1000000, percentage: 15.9, growth: 3.8 }
  ]);

  const [newEntry, setNewEntry] = useState({
    category: '',
    amount: '',
    description: '',
    product: '',
    quantity: '',
    unitCost: ''
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  const handleAddCOGS = () => {
    if (newEntry.category && newEntry.amount && newEntry.description && newEntry.product) {
      const entry: COGSEntry = {
        id: Date.now().toString(),
        category: newEntry.category as 'raw_materials' | 'labor' | 'overhead' | 'other',
        amount: parseFloat(newEntry.amount),
        description: newEntry.description,
        product: newEntry.product,
        quantity: parseFloat(newEntry.quantity) || 0,
        unitCost: parseFloat(newEntry.unitCost) || 0
      };
      setCogsEntries([...cogsEntries, entry]);
      setNewEntry({ category: '', amount: '', description: '', product: '', quantity: '', unitCost: '' });
    }
  };

  const handleViewDetails = () => {
    console.log('View COGS details');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🏭 COGS Calculation</h1>
          <p className="text-gray-600">Track and calculate Cost of Goods Sold with detailed cost analysis</p>
        </div>

        {/* COGS Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Calculator className="h-4 w-4 mr-2 text-blue-500" />
                Total COGS
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.totalCOGS)}
              </div>
              <Button variant="outline" size="sm" className="w-full" onClick={handleViewDetails}>
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Package className="h-4 w-4 mr-2 text-green-500" />
                Raw Materials
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.rawMaterials)}
              </div>
              <p className="text-xs text-gray-500">{formatPercentage(60.3)} of total</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Users className="h-4 w-4 mr-2 text-purple-500" />
                Labor Costs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.laborCosts)}
              </div>
              <p className="text-xs text-gray-500">{formatPercentage(23.8)} of total</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Factory className="h-4 w-4 mr-2 text-orange-500" />
                Overhead
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.overhead)}
              </div>
              <p className="text-xs text-gray-500">{formatPercentage(15.9)} of total</p>
            </CardContent>
          </Card>
        </div>

        {/* COGS Breakdown */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle>COGS Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cogsBreakdown.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900">{item.category}</p>
                    <p className="text-sm text-gray-500">{formatCurrency(item.amount)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{formatPercentage(item.percentage)}</p>
                    <p className="text-sm text-green-600">{formatPercentage(item.growth)} growth</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Add New COGS Entry */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle>Add COGS Entry</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">COGS entry form functionality coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default COGSCalculation;
