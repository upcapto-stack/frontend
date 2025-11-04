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
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add HSN Code
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Total HSN Codes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">2,847</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Active Codes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">2,689</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Tax Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">15</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Imported</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">1,234</div>
            </CardContent>
          </Card>
        </div>

        {/* Content Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>HSN Codes List</CardTitle>
            <CardDescription>Manage HSN codes and tax classifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-gray-500">
              HSN code management interface will be displayed here
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HSNCodesPage;