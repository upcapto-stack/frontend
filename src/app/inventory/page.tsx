'use client';

import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Package, 
  TrendingUp, 
  TrendingDown,
  ArrowRightLeft,
  Receipt,
  Warehouse,
  Tag,
  BarChart3,
  ArrowRight,
  Plus,
  Download,
  AlertTriangle,
  CheckCircle,
  Calendar,
  Building2,
  FileText,
  Settings
} from 'lucide-react';
import Link from 'next/link';

export default function InventoryModulePage() {
  const inventoryModules = [
    {
      title: 'Inventory Dashboard',
      description: 'Comprehensive inventory overview and analytics',
      icon: BarChart3,
      href: '/inventory/dashboard',
      stats: 'Real-time monitoring',
      color: 'text-blue-600'
    },
    {
      title: 'Product Management',
      description: 'Manage products, specifications, and catalog',
      icon: Package,
      href: '/inventory/products',
      stats: '1,234 products',
      color: 'text-green-600'
    },
    {
      title: 'Stock Level Monitoring',
      description: 'Monitor stock levels and manage alerts',
      icon: AlertTriangle,
      href: '/inventory/stock',
      stats: '75 low stock items',
      color: 'text-orange-600'
    },
    {
      title: 'Expiry Tracking',
      description: 'Track product expiry dates and manage lifecycle',
      icon: Calendar,
      href: '/inventory/expiry',
      stats: '50 expiring soon',
      color: 'text-red-600'
    },
    {
      title: 'Stock Transfers',
      description: 'Manage inter-store and warehouse transfers',
      icon: ArrowRightLeft,
      href: '/inventory/transfers',
      stats: '12 transfers pending',
      color: 'text-purple-600'
    },
    {
      title: 'Asset Management',
      description: 'Manage company assets and assignments',
      icon: Building2,
      href: '/inventory/assets',
      stats: '450 total assets',
      color: 'text-indigo-600'
    },
    {
      title: 'Inventory Reports',
      description: 'Generate comprehensive inventory reports',
      icon: FileText,
      href: '/inventory/reports',
      stats: '8 report types',
      color: 'text-cyan-600'
    },
    {
      title: 'Inventory Settings',
      description: 'Configure inventory preferences and alerts',
      icon: Settings,
      href: '/inventory/settings',
      stats: 'Customizable',
      color: 'text-gray-600'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Inventory & WMS</h1>
          <p className="text-muted-foreground">Comprehensive Inventory Management System</p>
        </div>

        {/* Inventory Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Products</p>
                  <p className="text-2xl font-bold">1,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Warehouse className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">In Stock</p>
                  <p className="text-2xl font-bold">5,678</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Low Stock</p>
                  <p className="text-2xl font-bold">45</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">₹2.5M</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inventory Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {inventoryModules.map((module, index) => {
            const Icon = module.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Icon className={`h-6 w-6 ${module.color}`} />
                    <CardTitle className="text-lg">{module.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{module.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">
                      {module.stats}
                    </span>
                    <Link href={module.href}>
                      <Button variant="outline" size="sm">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/inventory/products">
                <Button variant="outline" className="w-full justify-start">
                  <Package className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </Link>
              <Link href="/inventory/transfers">
                <Button variant="outline" className="w-full justify-start">
                  <ArrowRightLeft className="h-4 w-4 mr-2" />
                  Stock Transfer
                </Button>
              </Link>
              <Link href="/inventory/stock">
                <Button variant="outline" className="w-full justify-start">
                  <Warehouse className="h-4 w-4 mr-2" />
                  Stock Count
                </Button>
              </Link>
              <Link href="/inventory/dashboard">
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Reports
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
