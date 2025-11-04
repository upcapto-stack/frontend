'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  Filter,
  Download,
  Upload,
  MoreHorizontal,
  TrendingUp,
  TrendingDown,
  DollarSign
} from 'lucide-react';

interface GSTRate {
  id: string;
  rateName: string;
  ratePercentage: number;
  rateType: 'CGST' | 'SGST' | 'IGST' | 'CESS';
  description?: string;
  applicableFrom: string;
  applicableTo?: string;
  isActive: boolean;
  isDefault: boolean;
  roundingMethod: 'round' | 'floor' | 'ceil';
  calculationMethod: 'percentage' | 'fixed';
  reverseCharge: boolean;
  createdAt: string;
  updatedAt: string;
}

const GSTRatesPage = () => {
  const [gstRates, setGstRates] = useState<GSTRate[]>([]);
  const [filteredRates, setFilteredRates] = useState<GSTRate[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  // Mock data
  useEffect(() => {
    const mockData: GSTRate[] = [
      {
        id: '1',
        rateName: 'CGST',
        ratePercentage: 9.00,
        rateType: 'CGST',
        description: 'Central Goods and Services Tax',
        applicableFrom: '2024-01-01',
        isActive: true,
        isDefault: true,
        roundingMethod: 'round',
        calculationMethod: 'percentage',
        reverseCharge: false,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '2',
        rateName: 'SGST',
        ratePercentage: 9.00,
        rateType: 'SGST',
        description: 'State Goods and Services Tax',
        applicableFrom: '2024-01-01',
        isActive: true,
        isDefault: true,
        roundingMethod: 'round',
        calculationMethod: 'percentage',
        reverseCharge: false,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '3',
        rateName: 'IGST',
        ratePercentage: 18.00,
        rateType: 'IGST',
        description: 'Integrated Goods and Services Tax',
        applicableFrom: '2024-01-01',
        isActive: true,
        isDefault: true,
        roundingMethod: 'round',
        calculationMethod: 'percentage',
        reverseCharge: false,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '4',
        rateName: 'CESS',
        ratePercentage: 1.00,
        rateType: 'CESS',
        description: 'Compensation Cess',
        applicableFrom: '2024-01-01',
        isActive: true,
        isDefault: false,
        roundingMethod: 'round',
        calculationMethod: 'percentage',
        reverseCharge: false,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '5',
        rateName: 'Zero Rate',
        ratePercentage: 0.00,
        rateType: 'CGST',
        description: 'Zero rated supplies',
        applicableFrom: '2024-01-01',
        isActive: true,
        isDefault: false,
        roundingMethod: 'round',
        calculationMethod: 'percentage',
        reverseCharge: false,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '6',
        rateName: 'Exempt',
        ratePercentage: 0.00,
        rateType: 'CGST',
        description: 'Exempt supplies',
        applicableFrom: '2024-01-01',
        isActive: true,
        isDefault: false,
        roundingMethod: 'round',
        calculationMethod: 'percentage',
        reverseCharge: false,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      }
    ];

    setGstRates(mockData);
    setFilteredRates(mockData);
    setIsLoading(false);
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = gstRates;

    if (searchTerm) {
      filtered = filtered.filter(rate => 
        rate.rateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rate.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterType !== 'all') {
      if (filterType === 'active') {
        filtered = filtered.filter(rate => rate.isActive);
      } else if (filterType === 'inactive') {
        filtered = filtered.filter(rate => !rate.isActive);
      } else if (filterType === 'default') {
        filtered = filtered.filter(rate => rate.isDefault);
      }
    }

    setFilteredRates(filtered);
  }, [searchTerm, filterType, gstRates]);

  const getRateTypeColor = (type: string) => {
    switch (type) {
      case 'CGST': return 'bg-blue-100 text-blue-800';
      case 'SGST': return 'bg-green-100 text-green-800';
      case 'IGST': return 'bg-purple-100 text-purple-800';
      case 'CESS': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const totalRates = gstRates.length;
  const activeRates = gstRates.filter(rate => rate.isActive).length;
  const inactiveRates = gstRates.filter(rate => !rate.isActive).length;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">GST Rate Management</h1>
              <p className="text-gray-600 mt-2">Manage GST rates, tax configurations, and compliance settings</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" className="gap-2">
                <Upload className="h-4 w-4" />
                Import
              </Button>
              <Button className="gap-2" onClick={() => setShowAddForm(true)}>
                <Plus className="h-4 w-4" />
                Add GST Rate
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Total Rates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{totalRates}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Active Rates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeRates}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Inactive Rates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{inactiveRates}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Default Rates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {gstRates.filter(rate => rate.isDefault).length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
            <CardDescription>Filter GST rates by type and status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search rates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Rates</option>
                  <option value="active">Active Only</option>
                  <option value="inactive">Inactive Only</option>
                  <option value="default">Default Rates</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* GST Rates Table */}
        <Card>
          <CardHeader>
            <CardTitle>GST Rates</CardTitle>
            <CardDescription>Manage all GST rate configurations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Rate Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Type</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Percentage</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Description</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRates.map((rate) => (
                    <tr key={rate.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="font-medium text-gray-900">{rate.rateName}</div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getRateTypeColor(rate.rateType)}>
                          {rate.rateType}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-gray-900">
                          {rate.ratePercentage.toFixed(2)}%
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600 text-sm">
                        {rate.description || 'N/A'}
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(rate.isActive)}>
                          {rate.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="gap-1">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="gap-1">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="gap-1 text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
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

export default GSTRatesPage;