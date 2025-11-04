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
          <h1 className="text-3xl font-bold">Product Variants</h1>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Variants</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Variant management will be displayed here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}