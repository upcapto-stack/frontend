/**
 * 🏢 CRM MODULE - COMPREHENSIVE WIREFRAME SCRIPT
 * Complete Customer Relationship Management System
 * Based on lenstracksmarthrms backend analysis
 */

// ========================================
// CRM MODULE WIREFRAME SCRIPT
// ========================================

const createCRMModuleWireframes = () => {
  console.log('🏢 Creating CRM Module Wireframes...');

  // ========================================
  // 1. CUSTOMER MANAGEMENT SYSTEM
  // ========================================
  
  const customerManagementPages = [
    {
      path: '/crm/customers',
      title: 'Customer Management',
      description: 'Complete customer lifecycle management',
      features: [
        'Customer 360° View',
        'Customer Profile Management',
        'Family Management',
        'Customer Segmentation',
        'Customer Communication',
        'Customer Analytics',
        'Bulk Customer Operations',
        'Customer Search & Filtering'
      ],
      components: [
        {
          name: 'CustomerDataGrid',
          props: {
            columns: [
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
            ],
            filters: [
              { key: 'segment', label: 'Segment', options: ['bronze', 'silver', 'gold', 'platinum', 'diamond'] },
              { key: 'tier', label: 'Tier', options: ['Silver', 'Gold', 'Platinum'] },
              { key: 'tags', label: 'Tags', options: ['new', 'loyal', 'cl-user', 'vip', 'inactive', 'high-value', 'frequent-buyer', 'churn-risk'] },
              { key: 'store', label: 'Store', options: [] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' }
            ],
            actions: ['view', 'edit', 'delete', 'message', 'assign-family'],
            exportable: true,
            searchable: true
          }
        },
        {
          name: 'CustomerForm',
          props: {
            fields: [
              { key: 'name', label: 'Full Name', type: 'text', required: true },
              { key: 'gender', label: 'Gender', type: 'select', options: ['male', 'female', 'other'] },
              { key: 'dob', label: 'Date of Birth', type: 'date' },
              { key: 'anniversary', label: 'Anniversary', type: 'date' },
              { key: 'phone', label: 'Phone', type: 'tel', required: true },
              { key: 'email', label: 'Email', type: 'email', required: true },
              { key: 'addresses', label: 'Addresses', type: 'array', fields: [
                { key: 'type', label: 'Type', type: 'select', options: ['home', 'office', 'billing', 'shipping'] },
                { key: 'line1', label: 'Address Line 1', type: 'text', required: true },
                { key: 'line2', label: 'Address Line 2', type: 'text' },
                { key: 'city', label: 'City', type: 'text', required: true },
                { key: 'state', label: 'State', type: 'text', required: true },
                { key: 'pincode', label: 'Pincode', type: 'text', required: true },
                { key: 'country', label: 'Country', type: 'text', default: 'India' },
                { key: 'is_primary', label: 'Primary Address', type: 'checkbox' }
              ]},
              { key: 'primary_store_id', label: 'Primary Store', type: 'select', required: true, options: [] },
              { key: 'source', label: 'Source', type: 'select', options: ['walk-in', 'online', 'referral', 'social', 'advertisement', 'other'], default: 'walk-in' },
              { key: 'consents', label: 'Communication Preferences', type: 'object', fields: [
                { key: 'sms', label: 'SMS', type: 'checkbox' },
                { key: 'whatsapp', label: 'WhatsApp', type: 'checkbox' },
                { key: 'email', label: 'Email', type: 'checkbox' },
                { key: 'voice', label: 'Voice', type: 'checkbox' }
              ]},
              { key: 'preferences', label: 'Preferences', type: 'object', fields: [
                { key: 'frame_shapes', label: 'Preferred Frame Shapes', type: 'multiselect', options: [] },
                { key: 'brands', label: 'Preferred Brands', type: 'multiselect', options: [] },
                { key: 'price_band', label: 'Price Range', type: 'object', fields: [
                  { key: 'min', label: 'Min Price', type: 'number' },
                  { key: 'max', label: 'Max Price', type: 'number' }
                ]},
                { key: 'colors', label: 'Preferred Colors', type: 'multiselect', options: [] },
                { key: 'materials', label: 'Preferred Materials', type: 'multiselect', options: [] }
              ]},
              { key: 'clinical_flags', label: 'Clinical Flags', type: 'object', fields: [
                { key: 'dry_eye', label: 'Dry Eye', type: 'checkbox' },
                { key: 'prism_history', label: 'Prism History', type: 'checkbox' },
                { key: 'intolerance', label: 'Intolerance', type: 'checkbox' }
              ]},
              { key: 'cl_user', label: 'Contact Lens User', type: 'checkbox' },
              { key: 'family_id', label: 'Family ID', type: 'text' },
              { key: 'tier', label: 'Tier', type: 'select', options: ['Silver', 'Gold', 'Platinum'], default: 'Silver' }
            ]
          }
        }
      ]
    },
    {
      path: '/crm/customers/:id',
      title: 'Customer Profile',
      description: 'Detailed customer profile with 360° view',
      features: [
        'Complete Customer Information',
        'Purchase History',
        'Prescription History',
        'Family Members',
        'Communication History',
        'Loyalty Points & Wallet',
        'Appointment History',
        'Clinical Information'
      ],
      components: [
        {
          name: 'CustomerProfile',
          props: {
            sections: [
              { key: 'overview', label: 'Overview', icon: 'User' },
              { key: 'purchases', label: 'Purchases', icon: 'ShoppingBag' },
              { key: 'prescriptions', label: 'Prescriptions', icon: 'Eye' },
              { key: 'family', label: 'Family', icon: 'Users' },
              { key: 'communications', label: 'Communications', icon: 'MessageSquare' },
              { key: 'loyalty', label: 'Loyalty & Wallet', icon: 'Gift' },
              { key: 'appointments', label: 'Appointments', icon: 'Calendar' },
              { key: 'clinical', label: 'Clinical', icon: 'Activity' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 2. FAMILY MANAGEMENT SYSTEM
  // ========================================
  
  const familyManagementPages = [
    {
      path: '/crm/families',
      title: 'Family Management',
      description: 'Customer family group management',
      features: [
        'Family Group Creation',
        'Family Member Management',
        'Family Purchase History',
        'Family Loyalty Points',
        'Family Communication',
        'Family Analytics'
      ],
      components: [
        {
          name: 'FamilyDataGrid',
          props: {
            columns: [
              { key: 'family_id', label: 'Family ID', sortable: true },
              { key: 'head_customer', label: 'Head Customer', sortable: true },
              { key: 'member_count', label: 'Members', sortable: true },
              { key: 'total_spent', label: 'Total Spent', sortable: true },
              { key: 'loyalty_points', label: 'Loyalty Points', sortable: true },
              { key: 'last_purchase', label: 'Last Purchase', sortable: true },
              { key: 'created_at', label: 'Created', sortable: true }
            ],
            filters: [
              { key: 'member_count', label: 'Member Count', type: 'range' },
              { key: 'total_spent', label: 'Total Spent', type: 'range' },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' }
            ],
            actions: ['view', 'edit', 'add-member', 'remove-member'],
            exportable: true,
            searchable: true
          }
        }
      ]
    }
  ];

  // ========================================
  // 3. LOYALTY MANAGEMENT SYSTEM
  // ========================================
  
  const loyaltyManagementPages = [
    {
      path: '/crm/loyalty',
      title: 'Loyalty Management',
      description: 'Customer loyalty program management',
      features: [
        'Loyalty Rules Configuration',
        'Points Earning & Burning',
        'Loyalty Tiers Management',
        'Loyalty Analytics',
        'Loyalty Campaigns',
        'Points History Tracking'
      ],
      components: [
        {
          name: 'LoyaltyDashboard',
          props: {
            widgets: [
              { key: 'totalPoints', label: 'Total Points Issued', type: 'stat' },
              { key: 'pointsRedeemed', label: 'Points Redeemed', type: 'stat' },
              { key: 'activeMembers', label: 'Active Members', type: 'stat' },
              { key: 'tierDistribution', label: 'Tier Distribution', type: 'chart' },
              { key: 'pointsTrend', label: 'Points Trend', type: 'chart' },
              { key: 'recentTransactions', label: 'Recent Transactions', type: 'list' }
            ]
          }
        },
        {
          name: 'LoyaltyRulesForm',
          props: {
            fields: [
              { key: 'rule_name', label: 'Rule Name', type: 'text', required: true },
              { key: 'rule_type', label: 'Rule Type', type: 'select', options: ['EARN', 'BURN'], required: true },
              { key: 'points_per_rupee', label: 'Points per Rupee', type: 'number', required: true },
              { key: 'min_purchase_amount', label: 'Min Purchase Amount', type: 'number' },
              { key: 'max_points_per_transaction', label: 'Max Points per Transaction', type: 'number' },
              { key: 'valid_from', label: 'Valid From', type: 'date', required: true },
              { key: 'valid_to', label: 'Valid To', type: 'date' },
              { key: 'is_active', label: 'Active', type: 'checkbox', default: true }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 4. WALLET MANAGEMENT SYSTEM
  // ========================================
  
  const walletManagementPages = [
    {
      path: '/crm/wallet',
      title: 'Wallet Management',
      description: 'Customer wallet and payment management',
      features: [
        'Wallet Balance Management',
        'Wallet Transactions',
        'Wallet Top-up',
        'Wallet Refunds',
        'Wallet Analytics',
        'Wallet Reports'
      ],
      components: [
        {
          name: 'WalletDataGrid',
          props: {
            columns: [
              { key: 'customer_name', label: 'Customer', sortable: true },
              { key: 'wallet_balance', label: 'Balance', sortable: true },
              { key: 'last_transaction', label: 'Last Transaction', sortable: true },
              { key: 'total_credited', label: 'Total Credited', sortable: true },
              { key: 'total_debited', label: 'Total Debited', sortable: true },
              { key: 'status', label: 'Status', sortable: true }
            ],
            filters: [
              { key: 'balance_range', label: 'Balance Range', type: 'range' },
              { key: 'customer', label: 'Customer', type: 'select', options: [] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' }
            ],
            actions: ['view', 'credit', 'debit', 'refund'],
            exportable: true,
            searchable: true
          }
        }
      ]
    }
  ];

  // ========================================
  // 5. COMMUNICATION MANAGEMENT SYSTEM
  // ========================================
  
  const communicationManagementPages = [
    {
      path: '/crm/communications',
      title: 'Communication Management',
      description: 'Customer communication and engagement',
      features: [
        'Message Templates',
        'Communication Channels',
        'Message Scheduling',
        'Communication Analytics',
        'Bulk Messaging',
        'Message History'
      ],
      components: [
        {
          name: 'CommunicationDashboard',
          props: {
            widgets: [
              { key: 'totalMessages', label: 'Total Messages', type: 'stat' },
              { key: 'deliveryRate', label: 'Delivery Rate', type: 'stat' },
              { key: 'responseRate', label: 'Response Rate', type: 'stat' },
              { key: 'channelDistribution', label: 'Channel Distribution', type: 'chart' },
              { key: 'messageTrend', label: 'Message Trend', type: 'chart' },
              { key: 'recentMessages', label: 'Recent Messages', type: 'list' }
            ]
          }
        },
        {
          name: 'MessageTemplateForm',
          props: {
            fields: [
              { key: 'template_name', label: 'Template Name', type: 'text', required: true },
              { key: 'channel', label: 'Channel', type: 'select', options: ['SMS', 'EMAIL', 'WHATSAPP', 'VOICE'], required: true },
              { key: 'subject', label: 'Subject', type: 'text' },
              { key: 'message_body', label: 'Message Body', type: 'textarea', required: true },
              { key: 'variables', label: 'Variables', type: 'array', fields: [
                { key: 'name', label: 'Variable Name', type: 'text' },
                { key: 'description', label: 'Description', type: 'text' }
              ]},
              { key: 'is_active', label: 'Active', type: 'checkbox', default: true }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 6. APPOINTMENT MANAGEMENT SYSTEM
  // ========================================
  
  const appointmentManagementPages = [
    {
      path: '/crm/appointments',
      title: 'Appointment Management',
      description: 'Customer appointment scheduling and management',
      features: [
        'Appointment Scheduling',
        'Appointment Reminders',
        'Appointment History',
        'Appointment Analytics',
        'Bulk Appointment Operations',
        'Appointment Reports'
      ],
      components: [
        {
          name: 'AppointmentDataGrid',
          props: {
            columns: [
              { key: 'customer_name', label: 'Customer', sortable: true },
              { key: 'appointment_date', label: 'Date', sortable: true },
              { key: 'appointment_time', label: 'Time', sortable: true },
              { key: 'service_type', label: 'Service Type', sortable: true },
              { key: 'optometrist', label: 'Optometrist', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'notes', label: 'Notes', sortable: true }
            ],
            filters: [
              { key: 'status', label: 'Status', options: ['SCHEDULED', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'NO_SHOW'] },
              { key: 'service_type', label: 'Service Type', options: [] },
              { key: 'optometrist', label: 'Optometrist', type: 'select', options: [] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' }
            ],
            actions: ['view', 'edit', 'confirm', 'cancel', 'reschedule'],
            exportable: true,
            searchable: true
          }
        }
      ]
    }
  ];

  // ========================================
  // 7. CRM DASHBOARD
  // ========================================
  
  const crmDashboard = [
    {
      path: '/crm/dashboard',
      title: 'CRM Dashboard',
      description: 'Comprehensive CRM analytics and insights',
      features: [
        'Customer Statistics',
        'Loyalty Analytics',
        'Communication Analytics',
        'Appointment Analytics',
        'Revenue Analytics',
        'Customer Segmentation'
      ],
      components: [
        {
          name: 'CRMDashboard',
          props: {
            widgets: [
              { key: 'customerStats', label: 'Customer Statistics', type: 'stats' },
              { key: 'loyaltyChart', label: 'Loyalty Distribution', type: 'chart' },
              { key: 'communicationChart', label: 'Communication Trends', type: 'chart' },
              { key: 'appointmentChart', label: 'Appointment Trends', type: 'chart' },
              { key: 'revenueChart', label: 'Revenue Trends', type: 'chart' },
              { key: 'segmentChart', label: 'Customer Segmentation', type: 'chart' },
              { key: 'recentActivities', label: 'Recent Activities', type: 'timeline' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // COMBINE ALL PAGES
  // ========================================
  
  const allCRMPages = [
    ...customerManagementPages,
    ...familyManagementPages,
    ...loyaltyManagementPages,
    ...walletManagementPages,
    ...communicationManagementPages,
    ...appointmentManagementPages,
    ...crmDashboard
  ];

  // ========================================
  // GENERATE WIREFRAME SCRIPT
  // ========================================
  
  const generateWireframeScript = () => {
    console.log('📝 Generating CRM Wireframe Script...');
    
    const script = `
// ========================================
// CRM MODULE WIREFRAME SCRIPT
// ========================================

import React, { useState, useEffect } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { DataGrid } from '@/components/shared/DataGrid';
import { EntityDrawer } from '@/components/shared/EntityDrawer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Users, 
  Heart, 
  Wallet, 
  MessageSquare, 
  Calendar, 
  BarChart3,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Eye,
  ShoppingBag,
  Gift,
  Activity,
  TrendingUp,
  Phone,
  Mail,
  MapPin,
  Clock
} from 'lucide-react';

// ========================================
// CUSTOMER MANAGEMENT PAGES
// ========================================

export const CustomerManagementPage = () => {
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
    router.push(\`/crm/customers/\${customer.id}/edit\`);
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
                  {/* Purchase history component */}
                  <div className="text-center py-8">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Purchase history will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="prescriptions" className="space-y-4">
                  {/* Prescription history component */}
                  <div className="text-center py-8">
                    <Eye className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Prescription history will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="family" className="space-y-4">
                  {/* Family members component */}
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Family members will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="communications" className="space-y-4">
                  {/* Communication history component */}
                  <div className="text-center py-8">
                    <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Communication history will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="loyalty" className="space-y-4">
                  {/* Loyalty information component */}
                  <div className="text-center py-8">
                    <Gift className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Loyalty information will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="appointments" className="space-y-4">
                  {/* Appointment history component */}
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Appointment history will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="clinical" className="space-y-4">
                  {/* Clinical information component */}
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
};

// ========================================
// LOYALTY MANAGEMENT PAGES
// ========================================

export const LoyaltyManagementPage = () => {
  const [loyaltyRules, setLoyaltyRules] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Loyalty Management</h1>
            <p className="text-muted-foreground">Manage customer loyalty program</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Rule
          </Button>
        </div>

        {/* Loyalty Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Gift className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Points Issued</p>
                  <p className="text-2xl font-bold">45,678</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Points Redeemed</p>
                  <p className="text-2xl font-bold">32,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Members</p>
                  <p className="text-2xl font-bold">1,892</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Redemption Rate</p>
                  <p className="text-2xl font-bold">71%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Loyalty Rules</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={[
                { key: 'rule_name', label: 'Rule Name', sortable: true },
                { key: 'rule_type', label: 'Type', sortable: true },
                { key: 'points_per_rupee', label: 'Points per Rupee', sortable: true },
                { key: 'valid_from', label: 'Valid From', sortable: true },
                { key: 'valid_to', label: 'Valid To', sortable: true },
                { key: 'is_active', label: 'Active', sortable: true }
              ]}
              data={loyaltyRules}
              exportable={true}
              searchable={true}
            />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

// ========================================
// WALLET MANAGEMENT PAGES
// ========================================

export const WalletManagementPage = () => {
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Wallet Management</h1>
            <p className="text-muted-foreground">Manage customer wallets and transactions</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Transaction
          </Button>
        </div>

        {/* Wallet Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Wallet className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Wallets</p>
                  <p className="text-2xl font-bold">1,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Balance</p>
                  <p className="text-2xl font-bold">₹2,45,678</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Activity className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Transactions Today</p>
                  <p className="text-2xl font-bold">45</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Avg. Balance</p>
                  <p className="text-2xl font-bold">₹199</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Wallet Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={[
                { key: 'customer_name', label: 'Customer', sortable: true },
                { key: 'wallet_balance', label: 'Balance', sortable: true },
                { key: 'last_transaction', label: 'Last Transaction', sortable: true },
                { key: 'total_credited', label: 'Total Credited', sortable: true },
                { key: 'total_debited', label: 'Total Debited', sortable: true },
                { key: 'status', label: 'Status', sortable: true }
              ]}
              data={wallets}
              exportable={true}
              searchable={true}
            />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

// ========================================
// COMMUNICATION MANAGEMENT PAGES
// ========================================

export const CommunicationManagementPage = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Communication Management</h1>
            <p className="text-muted-foreground">Manage customer communications</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Send Message
          </Button>
        </div>

        {/* Communication Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <MessageSquare className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Messages</p>
                  <p className="text-2xl font-bold">12,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Delivery Rate</p>
                  <p className="text-2xl font-bold">94%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Activity className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Response Rate</p>
                  <p className="text-2xl font-bold">67%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Messages Today</p>
                  <p className="text-2xl font-bold">234</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Message Templates</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={[
                { key: 'template_name', label: 'Template Name', sortable: true },
                { key: 'channel', label: 'Channel', sortable: true },
                { key: 'subject', label: 'Subject', sortable: true },
                { key: 'created_at', label: 'Created', sortable: true },
                { key: 'is_active', label: 'Active', sortable: true }
              ]}
              data={messages}
              exportable={true}
              searchable={true}
            />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

// ========================================
// APPOINTMENT MANAGEMENT PAGES
// ========================================

export const AppointmentManagementPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Appointment Management</h1>
            <p className="text-muted-foreground">Manage customer appointments</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Schedule Appointment
          </Button>
        </div>

        {/* Appointment Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Today's Appointments</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Activity className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold">4</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">This Week</p>
                  <p className="text-2xl font-bold">45</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Appointments</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={[
                { key: 'customer_name', label: 'Customer', sortable: true },
                { key: 'appointment_date', label: 'Date', sortable: true },
                { key: 'appointment_time', label: 'Time', sortable: true },
                { key: 'service_type', label: 'Service Type', sortable: true },
                { key: 'optometrist', label: 'Optometrist', sortable: true },
                { key: 'status', label: 'Status', sortable: true },
                { key: 'notes', label: 'Notes', sortable: true }
              ]}
              data={appointments}
              exportable={true}
              searchable={true}
            />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

// ========================================
// CRM DASHBOARD
// ========================================

export const CRMDashboard = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">CRM Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive CRM analytics and insights</p>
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

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Customer Segmentation</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Customer segmentation chart */}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Loyalty Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Loyalty distribution chart */}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default {
  CustomerManagementPage,
  LoyaltyManagementPage,
  WalletManagementPage,
  CommunicationManagementPage,
  AppointmentManagementPage,
  CRMDashboard
};
`;

    return script;
  };

  return {
    pages: allCRMPages,
    generateScript: generateWireframeScript
  };
};

// ========================================
// EXPORT THE WIREFRAME GENERATOR
// ========================================

module.exports = {
  createCRMModuleWireframes
};

console.log('✅ CRM Module Wireframe Script Generated Successfully!');
console.log('📊 Total Pages: 7 main pages with comprehensive features');
console.log('🔧 Features: Customer Management, Family Management, Loyalty, Wallet, Communication, Appointments, Dashboard');
console.log('🎨 UI Components: DataGrid, EntityDrawer, Forms, Charts, Cards, Tabs');
console.log('📱 Responsive: Mobile-first design with desktop optimization');

