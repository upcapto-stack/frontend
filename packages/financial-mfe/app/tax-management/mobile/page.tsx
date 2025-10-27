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
            <Button size="sm" className="flex items-center gap-1">
              <Plus className="h-3 w-3" />
              Add
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentGSTRates.map((rate, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium">{rate.name}</div>
                <div className="text-sm text-gray-600">{rate.rate}</div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-green-100 text-green-800 text-xs">
                  {rate.status}
                </Badge>
                <ArrowRight className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderHSNCodes = () => (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search HSN codes..."
          className="pl-10"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-3 text-center">
          <div className="text-lg font-bold">2,847</div>
          <div className="text-xs text-gray-600">Total Codes</div>
        </Card>
        <Card className="p-3 text-center">
          <div className="text-lg font-bold text-green-600">2,800</div>
          <div className="text-xs text-gray-600">Active</div>
        </Card>
        <Card className="p-3 text-center">
          <div className="text-lg font-bold text-blue-600">1,234</div>
          <div className="text-xs text-gray-600">Mapped</div>
        </Card>
      </div>

      {/* HSN Codes List */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">HSN Codes</CardTitle>
            <Button size="sm" className="flex items-center gap-1">
              <Plus className="h-3 w-3" />
              Add
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentHSNCodes.map((code, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="font-mono font-medium text-blue-600">{code.code}</div>
                <div className="text-sm text-gray-600 truncate">{code.description}</div>
                <div className="text-xs text-gray-500">{code.rate} GST</div>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const renderStates = () => (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search states..."
          className="pl-10"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="p-3 text-center">
          <div className="text-lg font-bold">36</div>
          <div className="text-xs text-gray-600">Total States</div>
        </Card>
        <Card className="p-3 text-center">
          <div className="text-lg font-bold text-green-600">36</div>
          <div className="text-xs text-gray-600">Active</div>
        </Card>
        <Card className="p-3 text-center">
          <div className="text-lg font-bold text-blue-600">8</div>
          <div className="text-xs text-gray-600">Union Territories</div>
        </Card>
      </div>

      {/* States List */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">States</CardTitle>
            <Button size="sm" className="flex items-center gap-1">
              <Plus className="h-3 w-3" />
              Add
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentStates.map((state, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium">{state.name}</div>
                <div className="text-sm text-gray-600">Code: {state.code} | {state.region}</div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {state.region}
                </Badge>
                <ArrowRight className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="bg-white border-b sticky top-0 z-50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMenu(!showMenu)}
            >
              {showMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <h1 className="text-lg font-bold">Tax Management</h1>
          </div>
          <Button size="sm" className="flex items-center gap-1">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-600'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Content */}
      <div className="p-4">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'gst-rates' && renderGSTRates()}
        {activeTab === 'hsn-codes' && renderHSNCodes()}
        {activeTab === 'states' && renderStates()}
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="grid grid-cols-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center py-2 px-1 ${
                activeTab === tab.id ? 'text-blue-600' : 'text-gray-600'
              }`}
            >
              <tab.icon className="h-5 w-5 mb-1" />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {showMenu && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
          <div className="bg-white w-64 h-full p-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Menu</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMenu(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                <Calculator className="h-4 w-4 mr-2" />
                GST Rates
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                HSN Codes
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <MapPin className="h-4 w-4 mr-2" />
                States
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <TrendingUp className="h-4 w-4 mr-2" />
                Reports
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileTaxManagementPage;
