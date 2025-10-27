'use client';

import React from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Heart, 
  Wallet, 
  MessageSquare, 
  Calendar, 
  BarChart3,
  ArrowRight,
  Users2,
  Gift,
  CreditCard,
  Phone,
  Clock
} from 'lucide-react';
import Link from 'next/link';

export default function CRMModulePage() {
  const crmModules = [
    {
      title: 'Customer Management',
      description: 'Manage customer profiles, preferences, and relationships',
      icon: Users,
      href: '/crm/customers',
      stats: '2,456 customers',
      color: 'text-blue-600'
    },
    {
      title: 'Family Management',
      description: 'Organize customers into family groups for better service',
      icon: Users2,
      href: '/crm/families',
      stats: '456 families',
      color: 'text-green-600'
    },
    {
      title: 'Loyalty Management',
      description: 'Track and manage customer loyalty points and rewards',
      icon: Gift,
      href: '/crm/loyalty',
      stats: '45,678 points issued',
      color: 'text-purple-600'
    },
    {
      title: 'Wallet Management',
      description: 'Handle customer wallet balances and transactions',
      icon: CreditCard,
      href: '/crm/wallet',
      stats: '₹2,45,678 total balance',
      color: 'text-green-600'
    },
    {
      title: 'Communication',
      description: 'Send messages and manage customer communications',
      icon: Phone,
      href: '/crm/communications',
      stats: '12,456 messages sent',
      color: 'text-orange-600'
    },
    {
      title: 'Appointments',
      description: 'Schedule and manage customer appointments',
      icon: Clock,
      href: '/crm/appointments',
      stats: '12 appointments today',
      color: 'text-red-600'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">CRM Module</h1>
          <p className="text-muted-foreground">Comprehensive Customer Relationship Management</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Customers</p>
                  <p className="text-2xl font-bold">2,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Heart className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Loyalty Members</p>
                  <p className="text-2xl font-bold">1,892</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Wallet className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Wallet Users</p>
                  <p className="text-2xl font-bold">1,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Avg. Order Value</p>
                  <p className="text-2xl font-bold">₹2,450</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CRM Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {crmModules.map((module, index) => {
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
              <Link href="/crm/customers">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Add Customer
                </Button>
              </Link>
              <Link href="/crm/appointments">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Appointment
                </Button>
              </Link>
              <Link href="/crm/communications">
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </Link>
              <Link href="/crm/dashboard">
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
