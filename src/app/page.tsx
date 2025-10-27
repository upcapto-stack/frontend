'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Navigation from '@/components/layout/Navigation';
import { 
  Shield, 
  Building2, 
  Users, 
  ShoppingCart, 
  User,
  ArrowRight,
  CheckCircle,
  Star,
  TrendingUp,
  Globe,
  Zap
} from 'lucide-react';

export default function HomePage() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const userRoles = [
    {
      id: 'super-admin',
      name: 'Super Admin',
      description: 'Platform-wide management and monitoring',
      icon: Shield,
      color: 'from-red-50 to-red-100 border-red-200',
      iconColor: 'text-red-600',
      features: ['Company Management', 'User Management', 'System Monitoring', 'Platform Analytics'],
      route: '/super-admin'
    },
    {
      id: 'company-admin',
      name: 'Company Admin',
      description: 'Company-wide business operations',
      icon: Building2,
      color: 'from-blue-50 to-blue-100 border-blue-200',
      iconColor: 'text-blue-600',
      features: ['Employee Management', 'Sales Management', 'Inventory Control', 'Financial Management'],
      route: '/company-admin'
    },
    {
      id: 'manager',
      name: 'Manager',
      description: 'Team and store management',
      icon: Users,
      color: 'from-green-50 to-green-100 border-green-200',
      iconColor: 'text-green-600',
      features: ['Team Management', 'Store Operations', 'Sales Performance', 'Team Analytics'],
      route: '/manager'
    },
    {
      id: 'employee',
      name: 'Employee',
      description: 'Personal dashboard and work tools',
      icon: User,
      color: 'from-purple-50 to-purple-100 border-purple-200',
      iconColor: 'text-purple-600',
      features: ['Attendance Tracking', 'Payroll Access', 'Task Management', 'Performance Reviews'],
      route: '/employee'
    },
    {
      id: 'customer',
      name: 'Customer',
      description: 'Customer portal and services',
      icon: ShoppingCart,
      color: 'from-orange-50 to-orange-100 border-orange-200',
      iconColor: 'text-orange-600',
      features: ['Order Management', 'Payment Tracking', 'Loyalty Program', 'Support Portal'],
      route: '/customer'
    }
  ];

  const handleRoleSelect = (role: Record<string, unknown>) => {
    setSelectedRole(role.id);
    
    // Validate route exists before redirecting
    const validRoutes = ['/super-admin', '/company-admin', '/manager', '/employee', '/customer'];
    if (validRoutes.includes(role.route as string)) {
      window.location.href = role.route as string;
    } else {
      console.error(`Route ${role.route} does not exist`);
      // Fallback to dashboard
      window.location.href = '/dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation userRole="super-admin" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🚀 ETELIOS ERP Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Complete Multi-tenant SAAS Platform with 20+ Modules
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              <CheckCircle className="h-4 w-4 mr-1" />
              Production Ready
            </Badge>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              <Star className="h-4 w-4 mr-1" />
              600+ Pages
            </Badge>
            <Badge variant="secondary" className="bg-purple-100 text-purple-800">
              <TrendingUp className="h-4 w-4 mr-1" />
              25+ Modules
            </Badge>
          </div>
        </div>

        {/* Platform Overview */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">🎯 Platform Overview</CardTitle>
            <CardDescription className="text-center">
              Complete interconnection system with role-based access control
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Multi-tenant Architecture</h3>
                <p className="text-gray-600">Complete tenant isolation with customizable themes and settings</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Real-time Analytics</h3>
                <p className="text-gray-600">Live business intelligence with advanced reporting and insights</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Enterprise Security</h3>
                <p className="text-gray-600">Role-based access control with comprehensive audit trails</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User Role Selection */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            👥 Select Your Role
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userRoles.map((role) => {
              const Icon = role.icon;
              return (
                <Card 
                  key={role.id} 
                  className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 ${role.color}`}
                  onClick={() => handleRoleSelect(role)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Icon className={`h-8 w-8 ${role.iconColor}`} />
                      <Badge variant="secondary" className="bg-white text-gray-700">
                        {role.name}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl">{role.name}</CardTitle>
                    <CardDescription>{role.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-4">
                      {role.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    <Button className="w-full" variant="outline">
                      Access Dashboard
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Features Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">✨ Complete Feature Set</CardTitle>
            <CardDescription className="text-center">
              All modules interconnected with complete wireframes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <h3 className="font-semibold text-blue-800 mb-2">HR Management</h3>
                  <p className="text-sm text-gray-600">Complete employee lifecycle management</p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-green-50 p-4 rounded-lg mb-4">
                  <h3 className="font-semibold text-green-800 mb-2">Sales & POS</h3>
                  <p className="text-sm text-gray-600">Advanced point of sale system</p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-purple-50 p-4 rounded-lg mb-4">
                  <h3 className="font-semibold text-purple-800 mb-2">Inventory</h3>
                  <p className="text-sm text-gray-600">Real-time inventory tracking</p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-orange-50 p-4 rounded-lg mb-4">
                  <h3 className="font-semibold text-orange-800 mb-2">Analytics</h3>
                  <p className="text-sm text-gray-600">Business intelligence dashboard</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
