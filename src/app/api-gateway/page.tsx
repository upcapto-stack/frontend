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
  DollarSign,
  Shield,
  Zap,
  Activity,
  Globe,
  Lock,
  Loader,
  BookOpen,
  TestTube
} from 'lucide-react';
import Link from 'next/link';

const apiGatewayModules = [
  {
    title: 'API Gateway Dashboard',
    description: 'Overview of API gateway statistics and quick actions',
    icon: LayoutDashboard,
    href: '/api-gateway/dashboard',
    stats: '150 APIs managed',
    color: 'text-blue-600'
  },
  {
    title: 'API Management',
    description: 'Manage and configure APIs',
    icon: Globe,
    href: '/api-gateway/management',
    stats: '25 new APIs',
    color: 'text-green-600'
  },
  {
    title: 'Rate Limiting',
    description: 'Configure rate limits and throttling',
    icon: Zap,
    href: '/api-gateway/rate-limiting',
    stats: '1M requests/hour',
    color: 'text-yellow-600'
  },
  {
    title: 'API Security',
    description: 'Manage API security and authentication',
    icon: Shield,
    href: '/api-gateway/security',
    stats: '99.9% secure',
    color: 'text-red-600'
  },
  {
    title: 'API Monitoring',
    description: 'Monitor API performance and health',
    icon: Activity,
    href: '/api-gateway/monitoring',
    stats: 'Real-time monitoring',
    color: 'text-purple-600'
  },
  {
    title: 'API Analytics',
    description: 'Analyze API usage and performance',
    icon: BarChart3,
    href: '/api-gateway/analytics',
    stats: 'Key metrics',
    color: 'text-indigo-600'
  },
  {
    title: 'Load Balancing',
    description: 'Configure load balancing strategies',
    icon: Loader,
    href: '/api-gateway/load-balancing',
    stats: '5 servers',
    color: 'text-orange-600'
  },
  {
    title: 'API Documentation',
    description: 'Manage API documentation and specs',
    icon: BookOpen,
    href: '/api-gateway/documentation',
    stats: '150 docs',
    color: 'text-cyan-600'
  },
  {
    title: 'API Testing',
    description: 'Test APIs and validate functionality',
    icon: TestTube,
    href: '/api-gateway/testing',
    stats: '50 test suites',
    color: 'text-pink-600'
  },
  {
    title: 'API Gateway Settings',
    description: 'Configure API gateway system parameters',
    icon: Settings,
    href: '/api-gateway/settings',
    stats: 'System configuration',
    color: 'text-gray-600'
  },
];

export default function ApiGatewayPage() {
  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">API Gateway Service</h1>
        <Button asChild>
          <Link href="/api-gateway/management">
            <Plus className="mr-2 h-4 w-4" /> Add New API
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {apiGatewayModules.map((module, index) => (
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
