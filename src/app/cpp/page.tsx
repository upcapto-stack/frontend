'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  GraduationCap, 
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
  User,
  CreditCard,
  FileCheck,
  RotateCcw,
  Shield,
  Target
} from 'lucide-react';
import Link from 'next/link';

const cppModules = [
  {
    title: 'CPP Dashboard',
    description: 'Overview of CPP statistics and quick actions',
    icon: BarChart3,
    href: '/cpp/dashboard',
    stats: '1,500 employees',
    color: 'text-blue-600'
  },
  {
    title: 'Employee CPP Enrollment',
    description: 'Enroll employees in CPP scheme',
    icon: User,
    href: '/cpp/enrollment',
    stats: '1,200 active',
    color: 'text-green-600'
  },
  {
    title: 'CPP Contribution Processing',
    description: 'Process monthly CPP contributions',
    icon: DollarSign,
    href: '/cpp/contributions',
    stats: '₹2.5M monthly',
    color: 'text-yellow-600'
  },
  {
    title: 'CPP Statement Generation',
    description: 'Generate CPP statements for employees',
    icon: FileText,
    href: '/cpp/statements',
    stats: 'Quarterly reports',
    color: 'text-purple-600'
  },
  {
    title: 'CPP Transfer Management',
    description: 'Manage CPP fund transfers',
    icon: RotateCcw,
    href: '/cpp/transfers',
    stats: '500 transfers',
    color: 'text-indigo-600'
  },
  {
    title: 'CPP Reports',
    description: 'Generate comprehensive CPP reports',
    icon: FileCheck,
    href: '/cpp/reports',
    stats: '12 report types',
    color: 'text-orange-600'
  },
  {
    title: 'CPP Settings',
    description: 'Configure CPP system settings',
    icon: Settings,
    href: '/cpp/settings',
    stats: 'System config',
    color: 'text-red-600'
  },
  {
    title: 'CPP Analytics',
    description: 'CPP analytics and insights',
    icon: TrendingUp,
    href: '/cpp/analytics',
    stats: '95% compliance',
    color: 'text-cyan-600'
  },
  {
    title: 'CPP Compliance',
    description: 'Monitor CPP compliance status',
    icon: Shield,
    href: '/cpp/compliance',
    stats: 'Audit ready',
    color: 'text-pink-600'
  },
  {
    title: 'CPP Employee Portal',
    description: 'Employee self-service portal',
    icon: Users,
    href: '/cpp/portal',
    stats: 'Self-service',
    color: 'text-gray-600'
  }
];

export default function CPPPage() {
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">CPP (Central Provident Fund) Service</h1>
        <Button asChild>
          <Link href="/cpp/enrollment">
            <Plus className="mr-2 h-4 w-4" /> Enroll Employee
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cppModules.map((module, index) => (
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
