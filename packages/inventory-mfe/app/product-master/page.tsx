'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}