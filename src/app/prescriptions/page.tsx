'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Pill, 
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
  Settings
} from 'lucide-react';
import Link from 'next/link';

const prescriptionModules = [
  {
    title: 'Prescription Dashboard',
    description: 'Overview of prescription statistics and quick actions',
    icon: BarChart3,
    href: '/prescriptions/dashboard',
    stats: '2,500 prescriptions',
    color: 'text-blue-600'
  },
  {
    title: 'Create Prescription',
    description: 'Create new prescriptions for patients',
    icon: Plus,
    href: '/prescriptions/create',
    stats: '45 created today',
    color: 'text-green-600'
  },
  {
    title: 'Prescription Queue',
    description: 'Manage prescription approval and dispensing queue',
    icon: Clock,
    href: '/prescriptions/queue',
    stats: '150 pending',
    color: 'text-yellow-600'
  },
  {
    title: 'Prescription Details',
    description: 'View and manage individual prescription details',
    icon: Eye,
    href: '/prescriptions/details',
    stats: 'Real-time tracking',
    color: 'text-purple-600'
  },
  {
    title: 'Medication Inventory',
    description: 'Manage medication stock and inventory',
    icon: Pill,
    href: '/prescriptions/inventory',
    stats: '500 medications',
    color: 'text-indigo-600'
  },
  {
    title: 'Prescription Refill',
    description: 'Handle prescription refill requests',
    icon: TrendingUp,
    href: '/prescriptions/refill',
    stats: '25 pending refills',
    color: 'text-orange-600'
  },
  {
    title: 'Drug Interaction Checker',
    description: 'Check for drug interactions and conflicts',
    icon: AlertTriangle,
    href: '/prescriptions/interactions',
    stats: 'Safety first',
    color: 'text-red-600'
  },
  {
    title: 'Prescription Reports',
    description: 'Generate prescription and medication reports',
    icon: FileText,
    href: '/prescriptions/reports',
    stats: '12 report types',
    color: 'text-cyan-600'
  },
  {
    title: 'Prescription Analytics',
    description: 'Analytics and insights for prescription management',
    icon: BarChart3,
    href: '/prescriptions/analytics',
    stats: '95% success rate',
    color: 'text-pink-600'
  },
  {
    title: 'Prescription Settings',
    description: 'Configure prescription management settings',
    icon: Settings,
    href: '/prescriptions/settings',
    stats: 'System config',
    color: 'text-gray-600'
  }
];

export default function PrescriptionsPage() {
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Prescription Management</h1>
        <Button asChild>
          <Link href="/prescriptions/create">
            <Plus className="mr-2 h-4 w-4" /> Create Prescription
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {prescriptionModules.map((module, index) => (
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
