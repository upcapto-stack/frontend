'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  LayoutDashboard,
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
  DollarSign,
  Wrench,
  TrendingDown,
  Shield,
  Archive
} from 'lucide-react';
import Link from 'next/link';

const assetModules = [
  {
    title: 'Asset Dashboard',
    description: 'Overview of asset statistics and quick actions',
    icon: LayoutDashboard,
    href: '/assets/dashboard',
    stats: '2,500 total assets',
    color: 'text-blue-600'
  },
  {
    title: 'Add Asset',
    description: 'Add new assets to the system',
    icon: Plus,
    href: '/assets/add',
    stats: '45 added today',
    color: 'text-green-600'
  },
  {
    title: 'Asset List',
    description: 'Manage and track all assets',
    icon: Package,
    href: '/assets/list',
    stats: '150 active assets',
    color: 'text-yellow-600'
  },
  {
    title: 'Asset Details',
    description: 'View and manage individual asset details',
    icon: Eye,
    href: '/assets/details',
    stats: 'Real-time tracking',
    color: 'text-purple-600'
  },
  {
    title: 'Asset Transfer',
    description: 'Transfer assets between locations or departments',
    icon: TrendingUp,
    href: '/assets/transfer',
    stats: '25 pending transfers',
    color: 'text-indigo-600'
  },
  {
    title: 'Asset Maintenance',
    description: 'Schedule and track asset maintenance',
    icon: Wrench,
    href: '/assets/maintenance',
    stats: '50 scheduled maintenance',
    color: 'text-orange-600'
  },
  {
    title: 'Asset Depreciation',
    description: 'Track and calculate asset depreciation',
    icon: TrendingDown,
    href: '/assets/depreciation',
    stats: 'Monthly calculations',
    color: 'text-red-600'
  },
  {
    title: 'Asset Reports',
    description: 'Generate various reports on asset data',
    icon: FileText,
    href: '/assets/reports',
    stats: 'Customizable reports',
    color: 'text-cyan-600'
  },
  {
    title: 'Asset Analytics',
    description: 'Analyze asset trends and performance',
    icon: BarChart3,
    href: '/assets/analytics',
    stats: 'Key metrics',
    color: 'text-pink-600'
  },
  {
    title: 'Asset Settings',
    description: 'Configure asset management system parameters',
    icon: Settings,
    href: '/assets/settings',
    stats: 'System configuration',
    color: 'text-gray-600'
  },
];

export default function AssetsPage() {
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Asset Management Service</h1>
        <Button asChild>
          <Link href="/assets/add">
            <Plus className="mr-2 h-4 w-4" /> Add New Asset
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assetModules.map((module, index) => (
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
