'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  Search, 
  Download, 
  Mail, 
  RefreshCw, 
  ShoppingCart,
  Filter,
  Package,
  TrendingDown,
  Clock
} from 'lucide-react';

interface LowStockItem {
  id: string;
  sku: string;
  name: string;
  currentStock: number;
  minStock: number;
  difference: number;
  priority: 'high' | 'medium' | 'low';
  category: string;
  unitPrice: number;
  supplier: string;
  lastRestocked: string;
}

export default function LowStockAlerts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');

  const [alertStats, setAlertStats] = useState({
    lowStock: 45,
    critical: 12,
    outOfStock: 55,
    reorderRequired: 67,
    totalAlerts: 67
  });

  const [lowStockItems, setLowStockItems] = useState<LowStockItem[]>([
    {
      id: '1',
      sku: 'MOU001',
      name: 'Mouse',
      currentStock: 5,
      minStock: 20,
      difference: -15,
      priority: 'high',
      category: 'Electronics',
      unitPrice: 500,
      supplier: 'Tech Solutions Ltd',
      lastRestocked: '2024-01-15'
    },
    {
      id: '2',
      sku: 'KEY001',
      name: 'Keyboard',
      currentStock: 0,
      minStock: 10,
      difference: -10,
      priority: 'high',
      category: 'Electronics',
      unitPrice: 2000,
      supplier: 'Tech Solutions Ltd',
      lastRestocked: '2024-01-10'
    },
    {
      id: '3',
      sku: 'CAB001',
      name: 'USB Cable',
      currentStock: 8,
      minStock: 15,
      difference: -7,
      priority: 'medium',
      category: 'Electronics',
      unitPrice: 150,
      supplier: 'Cable World',
      lastRestocked: '2024-01-20'
    },
    {
      id: '4',
      sku: 'ADP001',
      name: 'Power Adapter',
      currentStock: 12,
      minStock: 20,
      difference: -8,
      priority: 'medium',
      category: 'Electronics',
      unitPrice: 800,
      supplier: 'Power Solutions',
      lastRestocked: '2024-01-18'
    },
    {
      id: '5',
      sku: 'HDD001',
      name: 'External HDD',
      currentStock: 3,
      minStock: 10,
      difference: -7,
      priority: 'high',
      category: 'Electronics',
      unitPrice: 5000,
      supplier: 'Storage Solutions',
      lastRestocked: '2024-01-12'
    },
    {
      id: '6',
      sku: 'PEN001',
      name: 'Ballpoint Pen',
      currentStock: 25,
      minStock: 50,
      difference: -25,
      priority: 'medium',
      category: 'Stationery',
      unitPrice: 10,
      supplier: 'Office Depot',
      lastRestocked: '2024-01-25'
    }
  ]);

  const filteredItems = lowStockItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || item.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800">🔴 High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800">🟡 Medium</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800">🟢 Low</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleCreatePurchaseOrder = () => {
    console.log('Creating purchase order for low stock items');
    // Implement purchase order creation logic
  };

  const handleNotifySuppliers = () => {
    console.log('Notifying suppliers about low stock');
    // Implement supplier notification logic
  };

  const handleGenerateReport = () => {
    console.log('Generating low stock report');
    // Implement report generation logic
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🚨 Low Stock Alerts</h1>
            <p className="text-gray-600 mt-2">Monitor and manage items that are running low on stock</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search items..."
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