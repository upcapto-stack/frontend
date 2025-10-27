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
  FileText,
  Database,
  Package,
  TrendingUp
} from 'lucide-react';

interface HSNCode {
  id: string;
  hsnCode: string;
  description: string;
  chapter: string;
  category: string;
  gstRate: number;
  cessRate: number;
  applicableFrom: string;
  applicableTo?: string;
  keywords: string[];
  isActive: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

const HSNCodesPage = () => {
  const [hsnCodes, setHsnCodes] = useState<HSNCode[]>([]);
  const [filteredCodes, setFilteredCodes] = useState<HSNCode[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterGstRate, setFilterGstRate] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  // Mock data
  useEffect(() => {
    const mockData: HSNCode[] = [
      {
        id: '1',
        hsnCode: '1001',
        description: 'Live horses, asses, mules and hinnies',
        chapter: '01',
        category: 'Live Animals',
        gstRate: 0,
        cessRate: 0,
        applicableFrom: '2024-01-01',
        keywords: ['horses', 'animals', 'live'],
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '2',
        hsnCode: '1002',
        description: 'Live bovine animals',
        chapter: '01',
        category: 'Live Animals',
        gstRate: 0,
        cessRate: 0,
        applicableFrom: '2024-01-01',
        keywords: ['bovine', 'animals', 'cattle'],
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '3',
        hsnCode: '1003',
        description: 'Live swine',
        chapter: '01',
        category: 'Live Animals',
        gstRate: 0,
        cessRate: 0,
        applicableFrom: '2024-01-01',
        keywords: ['swine', 'pigs', 'animals'],
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '4',
        hsnCode: '8471',
        description: 'Automatic data processing machines and units thereof',
        chapter: '84',
        category: 'Machinery',
        gstRate: 18,
        cessRate: 0,
        applicableFrom: '2024-01-01',
        keywords: ['computers', 'data processing', 'machines'],
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '5',
        hsnCode: '8517',
        description: 'Telephone sets, including telephones for cellular networks',
        chapter: '85',
        category: 'Electronics',
        gstRate: 18,
        cessRate: 0,
        applicableFrom: '2024-01-01',
        keywords: ['telephones', 'mobile', 'cellular'],
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '6',
        hsnCode: '2203',
        description: 'Beer made from malt',
        chapter: '22',
        category: 'Beverages',
        gstRate: 28,
        cessRate: 0,
        applicableFrom: '2024-01-01',
        keywords: ['beer', 'malt', 'alcohol'],
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      }
    ];

    setHsnCodes(mockData);
    setFilteredCodes(mockData);
    setIsLoading(false);
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = hsnCodes;

    if (searchTerm) {
      filtered = filtered.filter(code => 
        code.hsnCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        code.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        code.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (filterCategory !== 'all') {
      filtered = filtered.filter(code => code.category === filterCategory);
    }

    if (filterGstRate !== 'all') {
      const rate = parseFloat(filterGstRate);
      filtered = filtered.filter(code => code.gstRate === rate);
    }

    setFilteredCodes(filtered);
  }, [searchTerm, filterCategory, filterGstRate, hsnCodes]);

  const getGstRateColor = (rate: number) => {
    if (rate === 0) return 'bg-green-100 text-green-800';
    if (rate <= 5) return 'bg-blue-100 text-blue-800';
    if (rate <= 12) return 'bg-yellow-100 text-yellow-800';
    if (rate <= 18) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const totalCodes = hsnCodes.length;
  const activeCodes = hsnCodes.filter(code => code.isActive).length;
  const mappedProducts = 1234; // Mock data

  const categories = [...new Set(hsnCodes.map(code => code.category))];
  const gstRates = [...new Set(hsnCodes.map(code => code.gstRate))].sort((a, b) => a - b);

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
              <h1 className="text-3xl font-bold text-gray-900">HSN Code Management</h1>
              <p className="text-gray-600 mt-2">Manage HSN codes, tax classifications, and product categories</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                Import
              </Button>
              <Button onClick={() => setShowAddForm(true)} className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add New HSN Code
              </Button>
            </div>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total HSN Codes</CardTitle>
              <Database className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalCodes}</div>
              <p className="text-xs text-muted-foreground">
                All configured codes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Codes</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeCodes}</div>
              <p className="text-xs text-muted-foreground">
                Currently in use
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mapped Products</CardTitle>
              <Package className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{mappedProducts}</div>
              <p className="text-xs text-muted-foreground">
                Products using HSN codes
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search HSN codes or descriptions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                <select
                  value={filterGstRate}
                  onChange={(e) => setFilterGstRate(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All GST Rates</option>
                  {gstRates.map(rate => (
                    <option key={rate} value={rate}>{rate}%</option>
                  ))}
                </select>
                <Button variant="outline" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filter
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* HSN Codes Table */}
        <Card>
          <CardHeader>
            <CardTitle>HSN Code Management</CardTitle>
            <CardDescription>
              Manage and configure HSN codes for product classification
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium text-gray-900">HSN Code</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Description</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">GST Rate</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCodes.map((code) => (
                    <tr key={code.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="font-mono font-medium text-blue-600">{code.hsnCode}</div>
                        <div className="text-sm text-gray-500">Chapter {code.chapter}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="max-w-xs">
                          <div className="font-medium text-gray-900 truncate">{code.description}</div>
                          {code.keywords.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {code.keywords.slice(0, 2).map((keyword, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {keyword}
                                </Badge>
                              ))}
                              {code.keywords.length > 2 && (
                                <Badge variant="outline" className="text-xs">
                                  +{code.keywords.length - 2}
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline">{code.category}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getGstRateColor(code.gstRate)}>
                          {code.gstRate}%
                        </Badge>
                        {code.cessRate > 0 && (
                          <div className="text-xs text-gray-500 mt-1">
                            +{code.cessRate}% CESS
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(code.isActive)}>
                          {code.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredCodes.length === 0 && (
              <div className="text-center py-8">
                <div className="text-gray-500">No HSN codes found</div>
                <p className="text-sm text-gray-400 mt-1">
                  {searchTerm ? 'Try adjusting your search criteria' : 'Add your first HSN code to get started'}
                </p>
              </div>
            )}

            {/* Pagination */}
            {filteredCodes.length > 0 && (
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-gray-500">
                  Showing 1-{filteredCodes.length} of {filteredCodes.length} HSN codes
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    ← Previous
                  </Button>
                  <Button variant="outline" size="sm" className="bg-blue-600 text-white">
                    1
                  </Button>
                  <Button variant="outline" size="sm" disabled>
                    Next →
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HSNCodesPage;
