'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Heart, 
  Wallet, 
  MessageSquare, 
  Calendar, 
  Eye,
  ShoppingBag,
  Gift,
  Activity,
  Phone,
  Mail,
  MapPin,
  Edit,
  Trash2
} from 'lucide-react';

export default function CustomerProfilePage() {
  const params = useParams();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Fetch customer data
    const fetchCustomer = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCustomer({
          id: params.id,
          customer_id: 'CUST-001',
          name: 'John Doe',
          phone: '+91 98765 43210',
          email: 'john.doe@example.com',
          segment: 'gold',
          tier: 'Gold',
          loyalty_points: 1250,
          wallet_balance: 2500,
          last_purchase: '2024-01-15',
          status: 'active',
          addresses: [
            {
              type: 'home',
              line1: '123 Main Street',
              city: 'Mumbai',
              state: 'Maharashtra',
              pincode: '400001',
              country: 'India',
              is_primary: true
            }
          ],
          preferences: {
            frame_shapes: ['round', 'square'],
            brands: ['Ray-Ban', 'Oakley'],
            price_band: { min: 2000, max: 10000 },
            colors: ['black', 'brown'],
            materials: ['metal', 'plastic']
          },
          clinical_flags: {
            dry_eye: false,
            prism_history: true,
            intolerance: false
          },
          cl_user: true,
          family_id: 'FAM-001'
        });
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchCustomer();
  }, [params.id]);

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

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </AdminLayout>
    );
  }

  if (!customer) {
    return (
      <AdminLayout>
        <div className="text-center py-8">
          <p className="text-muted-foreground">Customer not found</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{customer.name}</h1>
            <p className="text-muted-foreground">Customer ID: {customer.customer_id}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
            <Button variant="outline" size="sm">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Gift className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Loyalty Points</p>
                  <p className="text-2xl font-bold">{customer.loyalty_points}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Wallet className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Wallet Balance</p>
                  <p className="text-2xl font-bold">₹{customer.wallet_balance}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ShoppingBag className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Last Visit</p>
                  <p className="text-2xl font-bold">{customer.last_purchase}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Customer Details */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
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
              
              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Basic Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{customer.phone}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{customer.email}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{customer.addresses[0]?.line1}, {customer.addresses[0]?.city}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Customer Status</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Segment</span>
                        {getSegmentBadge(customer.segment)}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Tier</span>
                        {getTierBadge(customer.tier)}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Contact Lens User</span>
                        <Badge variant={customer.cl_user ? 'default' : 'secondary'}>
                          {customer.cl_user ? 'Yes' : 'No'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Preferences</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Frame Shapes</label>
                      <p className="text-sm text-muted-foreground">
                        {customer.preferences?.frame_shapes?.join(', ') || 'Not specified'}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Preferred Brands</label>
                      <p className="text-sm text-muted-foreground">
                        {customer.preferences?.brands?.join(', ') || 'Not specified'}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Price Range</label>
                      <p className="text-sm text-muted-foreground">
                        ₹{customer.preferences?.price_band?.min || 0} - ₹{customer.preferences?.price_band?.max || 0}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Preferred Colors</label>
                      <p className="text-sm text-muted-foreground">
                        {customer.preferences?.colors?.join(', ') || 'Not specified'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Clinical Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Dry Eye</span>
                      <Badge variant={customer.clinical_flags?.dry_eye ? 'destructive' : 'secondary'}>
                        {customer.clinical_flags?.dry_eye ? 'Yes' : 'No'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Prism History</span>
                      <Badge variant={customer.clinical_flags?.prism_history ? 'destructive' : 'secondary'}>
                        {customer.clinical_flags?.prism_history ? 'Yes' : 'No'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Intolerance</span>
                      <Badge variant={customer.clinical_flags?.intolerance ? 'destructive' : 'secondary'}>
                        {customer.clinical_flags?.intolerance ? 'Yes' : 'No'}
                      </Badge>
                    </div>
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
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
