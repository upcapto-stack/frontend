'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, 
  Plus, 
  Search, 
  Filter,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  Users,
  FileText,
  BarChart3,
  Settings,
  Building,
  Package,
  DollarSign
} from 'lucide-react';
import Link from 'next/link';

const purchaseModules = [
  {
    title: 'Purchase Dashboard',
    description: 'Overview of purchase statistics and quick actions',
    icon: BarChart3,
    href: '/purchases/dashboard',
    stats: '1,250 orders',
    color: 'text-blue-600'
  },
  {
    title: 'Create Purchase Order',
    description: 'Create new purchase orders for vendors',
    icon: Plus,
    href: '/purchases/create',
    stats: '45 created today',
    color: 'text-green-600'
  },
  {
    title: 'Purchase Orders',
    description: 'Manage and track all purchase orders',
    icon: ShoppingCart,
    href: '/purchases/orders',
    stats: '150 pending',
    color: 'text-yellow-600'
  },
  {
    title: 'Purchase Details',
    description: 'View and manage individual purchase order details',
    icon: Eye,
    href: '/purchases/details',
    stats: 'Real-time tracking',
    color: 'text-purple-600'
  },
  {
    title: 'Vendor Management',
    description: 'Manage vendor information and relationships',
    icon: Building,
    href: '/purchases/vendors',
    stats: '150 vendors',
    color: 'text-indigo-600'
  },
  {
    title: 'Goods Receipt',
    description: 'Receive and track delivered goods',
    icon: Package,
    href: '/purchases/receipt',
    stats: '50 pending receipt',
    color: 'text-orange-600'
  },
  {
    title: 'Purchase Approval',
    description: 'Approve and manage purchase order approvals',
    icon: CheckCircle,
    href: '/purchases/approval',
    stats: '25 pending approval',
    color: 'text-red-600'
  },
  {
    title: 'Purchase Reports',
    description: 'Generate purchase and procurement reports',
    icon: FileText,
    href: '/purchases/reports',
    stats: '12 report types',
    color: 'text-cyan-600'
  },
  {
    title: 'Purchase Analytics',
    description: 'Analytics and insights for purchase management',
    icon: BarChart3,
    href: '/purchases/analytics',
    stats: '83% approval rate',
    color: 'text-pink-600'
  },
  {
    title: 'Purchase Settings',
    description: 'Configure purchase management settings',
    icon: Settings,
    href: '/purchases/settings',
    stats: 'System config',
    color: 'text-gray-600'
  }
];

export default function PurchasesPage() {
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Purchase Management</h1>
        <Button asChild>
          <Link href="/purchases/create">
            <Plus className="mr-2 h-4 w-4" /> Create Purchase Order
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {purchaseModules.map((module, index) => (
          <Card key={index} className="p-6 flex flex-col justify-between hover:shadow-lg transition-shadow duration-200">
            <div>
              <module.icon className={`h-10 w-10 mb-4 ${module.color}`} />
              <h2 className="text-xl font-semibold mb-2">{module.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{module.description}</p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-300">{module.stats}</span>
              <Button variant="outline" asChild>
                <Link href={module.href}>View Details</Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </AdminLayout>
  );
}
