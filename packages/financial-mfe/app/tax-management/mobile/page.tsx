'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Calculator, 
  FileText, 
  MapPin, 
  Search,
  Plus,
  Filter,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Database,
  Package,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

const MobileTaxManagementPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showMenu, setShowMenu] = useState(false);

  const quickStats = [
    {
      title: 'GST Rates',
      value: '15',
      icon: Calculator,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'HSN Codes',
      value: '2,847',
      icon: FileText,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'States',
      value: '36',
      icon: MapPin,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Tax Collection',
      value: '₹2.4M',
      icon: DollarSign,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const recentGSTRates = [
    { name: 'CGST', rate: '9.00%', status: 'Active' },
    { name: 'SGST', rate: '9.00%', status: 'Active' },
    { name: 'IGST', rate: '18.00%', status: 'Active' },
    { name: 'CESS', rate: '1.00%', status: 'Active' }
  ];

  const recentHSNCodes = [
    { code: '1001', description: 'Live horses, asses, mules...', rate: '0%' },
    { code: '1002', description: 'Live bovine animals', rate: '0%' },
    { code: '1003', description: 'Live swine', rate: '0%' },
    { code: '8471', description: 'Automatic data processing...', rate: '18%' }
  ];

  const recentStates = [
    { name: 'Maharashtra', code: 'MH', region: 'West' },
    { name: 'Karnataka', code: 'KA', region: 'South' },
    { name: 'Tamil Nadu', code: 'TN', region: 'South' },
    { name: 'Delhi', code: 'DL', region: 'North' }
  ];

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'gst-rates', label: 'GST Rates', icon: Calculator },
    { id: 'hsn-codes', label: 'HSN Codes', icon: FileText },
    { id: 'states', label: 'States', icon: MapPin }
  ];

  const renderDashboard = () => (
    <div className="space-y-4">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        {quickStats.map((stat, index) => (
          <Card key={index} className="p-3">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
              <div>
                <div className="text-lg font-bold">{stat.value}</div>
                <div className="text-xs text-gray-600">{stat.title}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Recent Activities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-full">
              <Calculator className="h-4 w-4 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">New GST Rate Added</div>
              <div className="text-xs text-gray-500">CGST rate updated to 9%</div>
            </div>
            <div className="text-xs text-gray-400">2h ago</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-full">
              <FileText className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">HSN Code Imported</div>
              <div className="text-xs text-gray-500">8471 - Computer equipment codes</div>
            </div>
            <div className="text-xs text-gray-400">4h ago</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-full">
              <MapPin className="h-4 w-4 text-purple-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">State Configuration Updated</div>
              <div className="text-xs text-gray-500">Maharashtra tax rates updated</div>
            </div>
            <div className="text-xs text-gray-400">6h ago</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderGSTRates = () => (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search GST rates..."
          className="pl-10"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-3 text-center">
          <div className="text-lg font-bold">15</div>
          <div className="text-xs text-gray-600">Total Rates</div>
        </Card>
        <Card className="p-3 text-center">
          <div className="text-lg font-bold text-green-600">12</div>
          <div className="text-xs text-gray-600">Active</div>
        </Card>
        <Card className="p-3 text-center">
          <div className="text-lg font-bold text-red-600">3</div>
          <div className="text-xs text-gray-600">Inactive</div>
        </Card>
      </div>

      {/* GST Rates List */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">GST Rates</CardTitle>
            <Button size="sm" variant="outline">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {recentGSTRates.map((rate, index) => (
            <div key={index} className="flex items-center justify-between p-2 border-b border-gray-100 last:border-0">
              <div>
                <div className="text-sm font-medium">{rate.name}</div>
                <div className="text-xs text-gray-500">Rate: {rate.rate}</div>
              </div>
              <Badge className={rate.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                {rate.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderHSNCodes = () => (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search HSN codes..."
          className="pl-10"
        />
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">HSN Codes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {recentHSNCodes.map((code, index) => (
            <div key={index} className="p-3 border-b border-gray-100 last:border-0">
              <div className="flex items-center justify-between mb-1">
                <div className="text-sm font-medium">HSN {code.code}</div>
                <Badge>{code.rate}</Badge>
              </div>
              <div className="text-xs text-gray-500">{code.description}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderStates = () => (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search states..."
          className="pl-10"
        />
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">States & Territories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {recentStates.map((state, index) => (
            <div key={index} className="flex items-center justify-between p-3 border-b border-gray-100 last:border-0">
              <div>
                <div className="text-sm font-medium">{state.name}</div>
                <div className="text-xs text-gray-500">{state.code} • {state.region}</div>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <h1 className="text-lg font-bold text-gray-900">Tax Management</h1>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowMenu(!showMenu)}
        >
          {showMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex gap-2 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab(tab.id)}
              className="gap-2 whitespace-nowrap"
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </Button>
          );
        })}
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'gst-rates' && renderGSTRates()}
        {activeTab === 'hsn-codes' && renderHSNCodes()}
        {activeTab === 'states' && renderStates()}
      </div>
    </div>
  );
};

export default MobileTaxManagementPage;