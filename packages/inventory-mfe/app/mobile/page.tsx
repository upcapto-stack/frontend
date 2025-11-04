'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  BarChart3, 
  Package, 
  AlertTriangle, 
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Filter,
  Menu,
  ChevronRight,
  Eye,
  Edit,
  MoreVertical
} from 'lucide-react';

interface MobileInventoryItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
  lastUpdated: string;
}

export default function MobileInventoryDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showFilters, setShowFilters] = useState(false);

  const [stats, setStats] = useState({
    totalItems: 1350,
    inStock: 1250,
    lowStock: 45,
    outOfStock: 55,
    totalValue: 45200000
  });

  const [inventoryItems, setInventoryItems] = useState<MobileInventoryItem[]>([
    {
      id: '1',
      sku: 'LAP001',
      name: 'Dell Laptop',
      category: 'Electronics',
      stock: 45,
      price: 65000,
      status: 'in_stock',
      lastUpdated: '2 hours ago'
    },
    {
      id: '2',
      sku: 'CHR001',
      name: 'Office Chair',
      category: 'Furniture',
      stock: 120,
      price: 8000,
      status: 'in_stock',
      lastUpdated: '4 hours ago'
    },
    {
      id: '3',
      sku: 'KEY001',
      name: 'Keyboard',
      category: 'Electronics',
      stock: 0,
      price: 2000,
      status: 'out_of_stock',
      lastUpdated: '1 day ago'
    },
    {
      id: '4',
      sku: 'MOU001',
      name: 'Mouse',
      category: 'Electronics',
      stock: 5,
      price: 500,
      status: 'low_stock',
      lastUpdated: '6 hours ago'
    },
    {
      id: '5',
      sku: 'PRN001',
      name: 'HP Printer',
      category: 'Electronics',
      stock: 25,
      price: 15000,
      status: 'in_stock',
      lastUpdated: '3 hours ago'
    }
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_stock':
        return <Badge className="bg-green-100 text-green-800 text-xs">🟢 In Stock</Badge>;
      case 'low_stock':
        return <Badge className="bg-yellow-100 text-yellow-800 text-xs">🟡 Low Stock</Badge>;
      case 'out_of_stock':
        return <Badge className="bg-red-100 text-red-800 text-xs">🔴 Out of Stock</Badge>;
      default:
        return <Badge className="text-xs">Unknown</Badge>;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_stock':
        return 'text-green-600';
      case 'low_stock':
        return 'text-yellow-600';
      case 'out_of_stock':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-gray-900">📊 Inventory</h1>
              <p className="text-xs text-gray-600">Manage your inventory</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}