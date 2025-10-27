'use client';

import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Building2, 
  Clock, 
  ArrowRightLeft,
  Package,
  FileText,
  Shield,
  BarChart3,
  ArrowRight,
  UserPlus,
  Calendar,
  TrendingUp
} from 'lucide-react';
import Link from 'next/link';

export default function HRModulePage() {
  const hrModules = [
    {
      title: 'Employee Management',
      description: 'Manage employee profiles, roles, and organizational structure',
      icon: Users,
      href: '/hr/employees',
      stats: '245 employees',
      color: 'text-blue-600'
    },
    {
      title: 'Store Management',
      description: 'Manage store locations, staff assignments, and operations',
      icon: Building2,
      href: '/hr/stores',
      stats: '12 stores',
      color: 'text-green-600'
    },
    {
      title: 'Attendance Tracking',
      description: 'Track employee attendance, leaves, and working hours',
      icon: Clock,
      href: '/hr/attendance',
      stats: '98% attendance rate',
      color: 'text-purple-600'
    },
    {
      title: 'Transfers & Promotions',
      description: 'Manage employee transfers, promotions, and role changes',
      icon: ArrowRightLeft,
      href: '/hr/transfers',
      stats: '15 transfers this month',
      color: 'text-orange-600'
    },
    {
      title: 'Asset Management',
      description: 'Track and manage company assets and equipment',
      icon: Package,
      href: '/hr/assets',
      stats: '1,234 assets',
      color: 'text-cyan-600'
    },
    {
      title: 'Document Management',
      description: 'Store and manage employee documents and files',
      icon: FileText,
      href: '/hr/documents',
      stats: '5,678 documents',
      color: 'text-red-600'
    },
    {
      title: 'Compliance',
      description: 'Ensure compliance with labor laws and regulations',
      icon: Shield,
      href: '/hr/compliance',
      stats: '100% compliant',
      color: 'text-indigo-600'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">HR Management</h1>
          <p className="text-muted-foreground">Comprehensive Human Resource Management System</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Employees</p>
                  <p className="text-2xl font-bold">245</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Building2 className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Stores</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Attendance Rate</p>
                  <p className="text-2xl font-bold">98%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Projects</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* HR Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hrModules.map((module, index) => {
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
              <Link href="/hr/employees">
                <Button variant="outline" className="w-full justify-start">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Employee
                </Button>
              </Link>
              <Link href="/hr/attendance">
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Mark Attendance
                </Button>
              </Link>
              <Link href="/hr/transfers">
                <Button variant="outline" className="w-full justify-start">
                  <ArrowRightLeft className="h-4 w-4 mr-2" />
                  Process Transfer
                </Button>
              </Link>
              <Link href="/hr/dashboard">
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
