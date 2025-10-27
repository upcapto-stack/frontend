'use client';

import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { EntityDrawer } from '@/components/shared/EntityDrawer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Heart, 
  Wallet, 
  MessageSquare, 
  Calendar, 
  BarChart3,
  Plus,
  Download,
  Upload,
  Eye,
  ShoppingBag,
  Gift,
  Activity,
  TrendingUp
} from 'lucide-react';

export default function CustomerManagementPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showCustomerDrawer, setShowCustomerDrawer] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const columns = [
    { key: 'customer_id', label: 'Customer ID', sortable: true },
    { key: 'name', label: 'Name', sortable: true },
    { key: 'phone', label: 'Phone', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'segment', label: 'Segment', sortable: true },
    { key: 'tier', label: 'Tier', sortable: true },
    { key: 'loyalty_points', label: 'Loyalty Points', sortable: true },
    { key: 'wallet_balance', label: 'Wallet Balance', sortable: true },
    { key: 'last_purchase', label: 'Last Purchase', sortable: true },
    { key: 'status', label: 'Status', sortable: true }
  ];

  const filters = [
    { key: 'segment', label: 'Segment', options: ['bronze', 'silver', 'gold', 'platinum', 'diamond'] },
    { key: 'tier', label: 'Tier', options: ['Silver', 'Gold', 'Platinum'] },
    { key: 'tags', label: 'Tags', options: ['new', 'loyal', 'cl-user', 'vip', 'inactive', 'high-value', 'frequent-buyer', 'churn-risk'] },
    { key: 'store', label: 'Store', options: [] },
    { key: 'dateRange', label: 'Date Range', type: 'daterange' }
  ];

  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
    setShowCustomerDrawer(true);
  };

  const handleEditCustomer = (customer) => {
    // Navigate to edit page
  };

  const handleDeleteCustomer = (customer) => {
    // Show confirmation dialog
    if (confirm('Are you sure you want to delete this customer?')) {
      // Delete customer
    }
  };

  const getSegmentBadge = (segment) => {
    const colors = {
      bronze: 'bg-amber-100 text-amber-800',
      silver: 'bg-gray-100 text-gray-800',
      gold: 'bg-yellow-100 text-yellow-800',
      platinum: 'bg-purple-100 text-purple-800',
      diamond: 'bg-blue-100 text-blue-800'
    };
    return <Badge className={colors[segment] || 'bg-gray-100 text-gray-800'}>{segment}</Badge>;
  };

  const getTierBadge = (tier) => {
    const colors = {
      Silver: 'bg-gray-100 text-gray-800',
      Gold: 'bg-yellow-100 text-yellow-800',
      Platinum: 'bg-purple-100 text-purple-800'
    };
    return <Badge className={colors[tier] || 'bg-gray-100 text-gray-800'}>{tier}</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Customer Management</h1>
            <p className="text-muted-foreground">Manage your customer relationships</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Customer
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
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
                <TrendingUp className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Avg. Order Value</p>
                  <p className="text-2xl font-bold">₹2,450</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Customer Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Directory</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">All Customers</TabsTrigger>
                <TabsTrigger value="vip">VIP</TabsTrigger>
                <TabsTrigger value="new">New</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="atrisk">At Risk</TabsTrigger>
              </TabsList>
              
              <TabsContent value={activeTab} className="mt-6">
                <DataGrid
                  columns={columns}
                  data={customers}
                  filters={filters}
                  onRowClick={handleViewCustomer}
                  onEdit={handleEditCustomer}
                  onDelete={handleDeleteCustomer}
                  exportable={true}
                  searchable={true}
                  selectable={true}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Customer Detail Drawer */}
        <EntityDrawer
          isOpen={showCustomerDrawer}
          onClose={() => setShowCustomerDrawer(false)}
          title={selectedCustomer?.name}
          subtitle={selectedCustomer?.customer_id}
        >
          {selectedCustomer && (
            <div className="space-y-6">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-8">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="purchases">Purchases</TabsTrigger>
                  <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
                  <TabsTrigger value="family">Family</TabsTrigger>
                  <TabsTrigger value="communications">Messages</TabsTrigger>
                  <TabsTrigger value="loyalty">Loyalty</TabsTrigger>
                  <TabsTrigger value="appointments">Appointments</TabsTrigger>
                  <TabsTrigger value="clinical">Clinical</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Customer ID</label>
                      <p className="text-sm text-muted-foreground">{selectedCustomer.customer_id}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Phone</label>
                      <p className="text-sm text-muted-foreground">{selectedCustomer.phone}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Email</label>
                      <p className="text-sm text-muted-foreground">{selectedCustomer.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Segment</label>
                      <div className="mt-1">{getSegmentBadge(selectedCustomer.segment)}</div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Tier</label>
                      <div className="mt-1">{getTierBadge(selectedCustomer.tier)}</div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Loyalty Points</label>
                      <p className="text-sm text-muted-foreground">{selectedCustomer.loyalty_points}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Wallet Balance</label>
                      <p className="text-sm text-muted-foreground">₹{selectedCustomer.wallet_balance}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Last Purchase</label>
                      <p className="text-sm text-muted-foreground">{selectedCustomer.last_purchase}</p>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="purchases" className="space-y-4">
                  <div className="text-center py-8">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Purchase history will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="prescriptions" className="space-y-4">
                  <div className="text-center py-8">
                    <Eye className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Prescription history will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="family" className="space-y-4">
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Family members will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="communications" className="space-y-4">
                  <div className="text-center py-8">
                    <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Communication history will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="loyalty" className="space-y-4">
                  <div className="text-center py-8">
                    <Gift className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Loyalty information will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="appointments" className="space-y-4">
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Appointment history will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="clinical" className="space-y-4">
                  <div className="text-center py-8">
                    <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Clinical information will be displayed here</p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </EntityDrawer>
      </div>
    </AdminLayout>
  );
}
