'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  BarChart3, 
  Download, 
  RefreshCw,
  Package,
  Settings,
  TrendingUp
} from 'lucide-react';

interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  specifications: string;
  price: number;
  costPrice: number;
  stock: number;
  status: 'active' | 'inactive';
  createdAt: string;
}

interface Product {
  id: string;
  name: string;
  brand: string;
  type: string;
  baseSku: string;
  totalVariants: number;
  status: 'active' | 'inactive';
}

export default function ProductVariants() {
  const [selectedProduct, setSelectedProduct] = useState('1');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newVariant, setNewVariant] = useState({
    name: '',
    sku: '',
    specifications: '',
    price: 0,
    stock: 0,
    status: 'active'
  });

  const [currentProduct, setCurrentProduct] = useState<Product>({
    id: '1',
    name: 'Dell Laptop XPS 13',
    brand: 'Dell',
    type: 'Hardware',
    baseSku: 'LAP001',
    totalVariants: 3,
    status: 'active'
  });

  const [variants, setVariants] = useState<ProductVariant[]>([
    {
      id: '1',
      name: 'Base Model',
      sku: 'LAP001',
      specifications: '8GB RAM, 256GB SSD',
      price: 65000,
      costPrice: 55000,
      stock: 25,
      status: 'active',
      createdAt: '2024-01-01'
    },
    {
      id: '2',
      name: 'Mid Range',
      sku: 'LAP002',
      specifications: '16GB RAM, 512GB SSD',
      price: 85000,
      costPrice: 70000,
      stock: 15,
      status: 'active',
      createdAt: '2024-01-02'
    },
    {
      id: '3',
      name: 'High End',
      sku: 'LAP003',
      specifications: '32GB RAM, 1TB SSD',
      price: 125000,
      costPrice: 100000,
      stock: 5,
      status: 'active',
      createdAt: '2024-01-03'
    }
  ]);

  const products = [
    { id: '1', name: 'Dell Laptop XPS 13', brand: 'Dell', variants: 3 },
    { id: '2', name: 'Office Chair', brand: 'IKEA', variants: 5 },
    { id: '3', name: 'HP Printer', brand: 'HP', variants: 2 },
    { id: '4', name: 'Samsung Monitor', brand: 'Samsung', variants: 4 }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddVariant = () => {
    if (newVariant.name && newVariant.sku && newVariant.price > 0) {
      const variant: ProductVariant = {
        id: Date.now().toString(),
        ...newVariant,
        costPrice: newVariant.price * 0.85, // Assuming 15% margin
        createdAt: new Date().toISOString().split('T')[0]
      };
      
      setVariants([...variants, variant]);
      setNewVariant({ name: '', sku: '', specifications: '', price: 0, stock: 0, status: 'active' });
      setShowAddForm(false);
    }
  };

  const handleEditVariant = (variantId: string) => {
    console.log('Edit variant:', variantId);
    // Implement edit logic
  };

  const handleDeleteVariant = (variantId: string) => {
    setVariants(variants.filter(v => v.id !== variantId));
  };

  const handleViewVariant = (variantId: string) => {
    console.log('View variant:', variantId);
    // Implement view logic
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🔄 Product Variants - {currentProduct.name}</h1>
            <p className="text-gray-600 mt-2">Manage product variants and specifications</p>
          </div>
        </div>
      </div>

      {/* Product Information */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-gray-900">{currentProduct.name}</h3>
              <p className="text-sm text-gray-600">
                Brand: {currentProduct.brand} • Type: {currentProduct.type} • 
                Base SKU: {currentProduct.baseSku} • Total Variants: {currentProduct.totalVariants} • 
                Status: {getStatusBadge(currentProduct.status)}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm">
                <BarChart3 className="h-4 w-4 mr-2" />
                Compare
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Variants List */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Variants List</CardTitle>
                <div className="flex items-center space-x-2">
                  <Button 
                    onClick={() => setShowAddForm(true)}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Variant
                  </Button>
                  <Button variant="outline" size="sm">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Compare
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variant Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">SKU</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Specifications</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Price</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Stock</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {variants.map((variant) => (
                        <tr key={variant.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{variant.name}</td>
                          <td className="py-3 px-4 font-mono text-sm">{variant.sku}</td>
                          <td className="py-3 px-4 text-gray-600">{variant.specifications}</td>
                          <td className="py-3 px-4 font-medium">{formatCurrency(variant.price)}</td>
                          <td className="py-3 px-4">
                            <span className={`font-medium ${
                              variant.stock === 0 ? 'text-red-600' : 
                              variant.stock < 10 ? 'text-yellow-600' : 
                              'text-green-600'
                            }`}>
                              {variant.stock}
                            </span>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(variant.status)}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewVariant(variant.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditVariant(variant.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteVariant(variant.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add New Variant Form */}
        <div className="space-y-6">
          {showAddForm && (
            <Card>
              <CardHeader>
                <CardTitle>Add New Variant</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="variant-name">Variant Name *</Label>
                  <Input
                    id="variant-name"
                    value={newVariant.name}
                    onChange={(e) => setNewVariant({...newVariant, name: e.target.value})}
                    placeholder="High End Pro"
                  />
                </div>
                <div>
                  <Label htmlFor="variant-sku">SKU *</Label>
                  <Input
                    id="variant-sku"
                    value={newVariant.sku}
                    onChange={(e) => setNewVariant({...newVariant, sku: e.target.value})}
                    placeholder="LAP004"
                  />
                </div>
                <div>
                  <Label htmlFor="specifications">Specifications</Label>
                  <Textarea
                    id="specifications"
                    value={newVariant.specifications}
                    onChange={(e) => setNewVariant({...newVariant, specifications: e.target.value})}
                    placeholder="32GB RAM, 1TB SSD, 4K Display"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="price">Price *</Label>
                    <Input
                      id="price"
                      type="number"
                      value={newVariant.price}
                      onChange={(e) => setNewVariant({...newVariant, price: parseFloat(e.target.value) || 0})}
                      placeholder="150000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="stock">Stock</Label>
                    <Input
                      id="stock"
                      type="number"
                      value={newVariant.stock}
                      onChange={(e) => setNewVariant({...newVariant, stock: parseInt(e.target.value) || 0})}
                      placeholder="10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select 
                    value={newVariant.status} 
                    onValueChange={(value) => setNewVariant({...newVariant, status: value as 'active' | 'inactive'})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleAddVariant}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Variant
                  </Button>
                  <Button 
                    onClick={() => setShowAddForm(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Variant Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Variant Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Variants:</span>
                <span className="font-medium">{variants.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Active Variants:</span>
                <span className="font-medium text-green-600">
                  {variants.filter(v => v.status === 'active').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Stock:</span>
                <span className="font-medium">
                  {variants.reduce((sum, v) => sum + v.stock, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Avg Price:</span>
                <span className="font-medium">
                  {formatCurrency(variants.reduce((sum, v) => sum + v.price, 0) / variants.length)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Price Range:</span>
                <span className="font-medium">
                  {formatCurrency(Math.min(...variants.map(v => v.price)))} - {formatCurrency(Math.max(...variants.map(v => v.price)))}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <BarChart3 className="h-4 w-4 mr-2" />
                Compare Variants
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="h-4 w-4 mr-2" />
                Price Analysis
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Package className="h-4 w-4 mr-2" />
                Stock Analysis
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
