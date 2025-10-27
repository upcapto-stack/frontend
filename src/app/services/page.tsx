'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Wrench, 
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
  Calendar,
  Activity,
  Ticket,
  UserCheck,
  Schedule,
  Shield
} from 'lucide-react';
import Link from 'next/link';

const serviceModules = [
  {
    title: 'Service Dashboard',
    description: 'Overview of service statistics and quick actions',
    icon: BarChart3,
    href: '/services/dashboard',
    stats: '2,500 services',
    color: 'text-blue-600'
  },
  {
    title: 'Create Service Ticket',
    description: 'Create new service tickets for customers',
    icon: Ticket,
    href: '/services/create',
    stats: '45 created today',
    color: 'text-green-600'
  },
  {
    title: 'Service Ticket List',
    description: 'Manage and track all service tickets',
    icon: FileText,
    href: '/services/tickets',
    stats: '300 pending',
    color: 'text-yellow-600'
  },
  {
    title: 'Service Ticket Details',
    description: 'View and manage individual service tickets',
    icon: Eye,
    href: '/services/details',
    stats: 'Real-time tracking',
    color: 'text-purple-600'
  },
  {
    title: 'Technician Management',
    description: 'Manage technician information and assignments',
    icon: Users,
    href: '/services/technicians',
    stats: '150 technicians',
    color: 'text-indigo-600'
  },
  {
    title: 'Service Scheduling',
    description: 'Schedule and manage service appointments',
    icon: Schedule,
    href: '/services/scheduling',
    stats: '500 scheduled',
    color: 'text-orange-600'
  },
  {
    title: 'Service Reports',
    description: 'Generate comprehensive service reports',
    icon: BarChart3,
    href: '/services/reports',
    stats: '12 report types',
    color: 'text-red-600'
  },
  {
    title: 'Service Settings',
    description: 'Configure service system settings',
    icon: Settings,
    href: '/services/settings',
    stats: 'System config',
    color: 'text-cyan-600'
  },
  {
    title: 'Service Analytics',
    description: 'Service analytics and insights',
    icon: TrendingUp,
    href: '/services/analytics',
    stats: '95% satisfaction',
    color: 'text-pink-600'
  },
  {
    title: 'Service Customer Portal',
    description: 'Customer self-service portal',
    icon: UserCheck,
    href: '/services/portal',
    stats: 'Self-service',
    color: 'text-gray-600'
  }
];

export default function ServicesPage() {
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Service Management Service</h1>
        <Button asChild>
          <Link href="/services/create">
            <Plus className="mr-2 h-4 w-4" /> Create Service Ticket
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {serviceModules.map((module, index) => (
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
