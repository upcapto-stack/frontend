'use client';

import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ShoppingCart, 
  FileText, 
  CreditCard,
  Receipt,
  DollarSign,
  BarChart3,
  ArrowRight,
  Plus,
  Download,
  TrendingUp,
  Eye,
  Package
} from 'lucide-react';
import Link from 'next/link';

export default function SalesModulePage() {
  const salesModules = [
    {
      title: 'Sales Orders',
      description: 'Manage sales orders and customer transactions',
      icon: ShoppingCart,
      href: '/sales/orders',
      stats: '156 orders today',
      color: 'text-blue-600'
    },
    {
      title: 'Prescriptions',
      description: 'Manage optical prescriptions and eye care services',
      icon: Eye,
      href: '/sales/prescriptions',
      stats: '45 prescriptions',
      color: 'text-green-600'
    },
    {
      title: 'POS System',
      description: 'Point of Sale terminal for in-store transactions',
      icon: CreditCard,
      href: '/sales/pos',
      stats: '12 terminals active',
      color: 'text-purple-600'
    },
    {
      title: 'Invoices',
      description: 'Generate and manage customer invoices',
      icon: Receipt,
      href: '/sales/invoices',
      stats: '234 invoices generated',
      color: 'text-orange-600'
    },
    {
      title: 'Payments',
      description: 'Track payments, refunds, and financial transactions',
      icon: DollarSign,
      href: '/sales/payments',
      stats: '₹125K collected',
      color: 'text-green-600'
    },
    {
      title: 'Analytics',
      description: 'Sales analytics, reports, and performance metrics',
      icon: BarChart3,
      href: '/sales/analytics',
      stats: '15% growth rate',
      color: 'text-cyan-600'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Sales & POS</h1>
          <p className="text-muted-foreground">Comprehensive Sales Management System</p>
        </div>

        {/* Sales Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ShoppingCart className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Today's Sales</p>
                  <p className="text-2xl font-bold">₹45,678</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Orders Today</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Items Sold</p>
                  <p className="text-2xl font-bold">234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Avg. Order Value</p>
                  <p className="text-2xl font-bold">₹293</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sales Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {salesModules.map((module, index) => {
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
              <Link href="/sales/pos">
                <Button variant="outline" className="w-full justify-start">
                  <CreditCard className="h-4 w-4 mr-2" />
                  New Sale
                </Button>
              </Link>
              <Link href="/sales/orders">
                <Button variant="outline" className="w-full justify-start">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Create Order
                </Button>
              </Link>
              <Link href="/sales/prescriptions">
                <Button variant="outline" className="w-full justify-start">
                  <Eye className="h-4 w-4 mr-2" />
                  Add Prescription
                </Button>
              </Link>
              <Link href="/sales/dashboard">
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
