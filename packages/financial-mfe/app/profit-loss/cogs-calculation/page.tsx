"use client";

import React, { useState, useEffect } from 'react';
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
      
      setCogsEntries([entry, ...cogsEntries]);
      setNewEntry({ category: '', amount: '', description: '', product: '', quantity: '', unitCost: '' });
    }
  };

  const getCOGSCategoryIcon = (category: string) => {
    switch (category) {
      case 'raw_materials':
        return <Package className="h-4 w-4 text-blue-500" />;
      case 'labor':
        return <Users className="h-4 w-4 text-green-500" />;
      case 'overhead':
        return <Factory className="h-4 w-4 text-purple-500" />;
      case 'other':
        return <Settings className="h-4 w-4 text-orange-500" />;
      default:
        return <Calculator className="h-4 w-4 text-gray-500" />;
    }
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
              <Button variant="outline" size="sm" className="w-full">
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
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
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
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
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
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* COGS Analysis Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">COGS % of Sales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600 mb-2">
                {formatPercentage(metrics.cogsPercentage)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Chart
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">COGS per Unit</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatCurrency(metrics.cogsPerUnit)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">COGS Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600 mb-2 flex items-center">
                <TrendingUp className="h-5 w-5 mr-1" />
                +{formatPercentage(metrics.cogsGrowth)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <TrendingUp className="h-4 w-4 mr-2" />
                View Trend
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">COGS Efficiency</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-2">
                {formatPercentage(metrics.cogsEfficiency)}
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <BarChart3 className="h-4 w-4 mr-2" />
                View Analysis
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Add COGS Entry Form */}
        <Card className="bg-white shadow-lg border-0 mb-8">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Add COGS Entry</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="cogs-category">COGS Category</Label>
                <Select value={newEntry.category} onValueChange={(value) => setNewEntry({...newEntry, category: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select COGS category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="raw_materials">Raw Materials</SelectItem>
                    <SelectItem value="labor">Labor</SelectItem>
                    <SelectItem value="overhead">Overhead</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter COGS amount"
                  value={newEntry.amount}
                  onChange={(e) => setNewEntry({...newEntry, amount: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="product">Product/Service</Label>
                <Select value={newEntry.product} onValueChange={(value) => setNewEntry({...newEntry, product: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select product/service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="product1">Product A</SelectItem>
                    <SelectItem value="product2">Product B</SelectItem>
                    <SelectItem value="service1">Service X</SelectItem>
                    <SelectItem value="service2">Service Y</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Enter COGS description"
                  value={newEntry.description}
                  onChange={(e) => setNewEntry({...newEntry, description: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  placeholder="Enter quantity"
                  value={newEntry.quantity}
                  onChange={(e) => setNewEntry({...newEntry, quantity: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="unit-cost">Unit Cost</Label>
                <Input
                  id="unit-cost"
                  type="number"
                  placeholder="Enter unit cost"
                  value={newEntry.unitCost}
                  onChange={(e) => setNewEntry({...newEntry, unitCost: e.target.value})}
                />
              </div>

              <div className="flex items-end">
                <Button onClick={handleAddCOGS} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Add COGS
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* COGS Breakdown Table */}
        <Card className="bg-white shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">COGS Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Category</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Percentage</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Growth</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cogsBreakdown.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.category}</td>
                      <td className="py-3 px-4 text-gray-900">{formatCurrency(item.amount)}</td>
                      <td className="py-3 px-4 text-gray-900">{formatPercentage(item.percentage)}</td>
                      <td className="py-3 px-4 text-green-600 flex items-center">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        +{formatPercentage(item.growth)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default COGSCalculation;
