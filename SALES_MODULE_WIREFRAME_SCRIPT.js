/**
 * 🏢 SALES MODULE - COMPREHENSIVE WIREFRAME SCRIPT
 * Complete Sales Management System with Orders, Prescriptions, POS
 * Based on lenstracksmarthrms backend analysis
 */

// ========================================
// SALES MODULE WIREFRAME SCRIPT
// ========================================

const createSalesModuleWireframes = () => {
  console.log('🏢 Creating Sales Module Wireframes...');

  // ========================================
  // 1. SALES ORDER MANAGEMENT
  // ========================================
  
  const salesOrderPages = [
    {
      path: '/sales/orders',
      title: 'Sales Orders',
      description: 'Complete sales order management',
      features: [
        'Order Creation & Management',
        'Order Processing Workflow',
        'Order Status Tracking',
        'Order Analytics',
        'Bulk Order Operations',
        'Order History',
        'Order Reports',
        'Order Fulfillment'
      ],
      components: [
        {
          name: 'SalesOrderDataGrid',
          props: {
            columns: [
              { key: 'order_id', label: 'Order ID', sortable: true },
              { key: 'customer_name', label: 'Customer', sortable: true },
              { key: 'order_date', label: 'Order Date', sortable: true },
              { key: 'total_amount', label: 'Total Amount', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'payment_status', label: 'Payment Status', sortable: true },
              { key: 'sales_person', label: 'Sales Person', sortable: true },
              { key: 'store', label: 'Store', sortable: true },
              { key: 'delivery_date', label: 'Delivery Date', sortable: true }
            ],
            filters: [
              { key: 'status', label: 'Status', options: ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] },
              { key: 'payment_status', label: 'Payment Status', options: ['PENDING', 'PAID', 'PARTIAL', 'REFUNDED'] },
              { key: 'sales_person', label: 'Sales Person', type: 'select', options: [] },
              { key: 'store', label: 'Store', type: 'select', options: [] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' },
              { key: 'amountRange', label: 'Amount Range', type: 'range' }
            ],
            actions: ['view', 'edit', 'process', 'cancel', 'invoice'],
            exportable: true,
            searchable: true
          }
        },
        {
          name: 'SalesOrderForm',
          props: {
            fields: [
              { key: 'customer_id', label: 'Customer', type: 'select', required: true, options: [] },
              { key: 'order_date', label: 'Order Date', type: 'date', required: true },
              { key: 'delivery_date', label: 'Delivery Date', type: 'date' },
              { key: 'sales_person_id', label: 'Sales Person', type: 'select', required: true, options: [] },
              { key: 'store_id', label: 'Store', type: 'select', required: true, options: [] },
              { key: 'items', label: 'Order Items', type: 'array', required: true, fields: [
                { key: 'product_id', label: 'Product', type: 'select', required: true, options: [] },
                { key: 'quantity', label: 'Quantity', type: 'number', required: true, min: 1 },
                { key: 'unit_price', label: 'Unit Price', type: 'number', required: true, min: 0 },
                { key: 'discount', label: 'Discount %', type: 'number', min: 0, max: 100 },
                { key: 'total', label: 'Total', type: 'number', readonly: true }
              ]},
              { key: 'subtotal', label: 'Subtotal', type: 'number', readonly: true },
              { key: 'discount_amount', label: 'Discount Amount', type: 'number', min: 0 },
              { key: 'tax_amount', label: 'Tax Amount', type: 'number', readonly: true },
              { key: 'total_amount', label: 'Total Amount', type: 'number', readonly: true },
              { key: 'payment_method', label: 'Payment Method', type: 'select', options: ['CASH', 'CARD', 'UPI', 'NET_BANKING', 'WALLET', 'CREDIT'] },
              { key: 'notes', label: 'Notes', type: 'textarea' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 2. PRESCRIPTION MANAGEMENT
  // ========================================
  
  const prescriptionPages = [
    {
      path: '/sales/prescriptions',
      title: 'Prescription Management',
      description: 'Eye prescription and vision data management',
      features: [
        'Prescription Recording',
        'Prescription History',
        'Vision Data Analysis',
        'Prescription Validation',
        'Prescription Reports',
        'Optometrist Management',
        'Prescription Analytics',
        'Prescription Workflow'
      ],
      components: [
        {
          name: 'PrescriptionDataGrid',
          props: {
            columns: [
              { key: 'prescription_id', label: 'Prescription ID', sortable: true },
              { key: 'customer_name', label: 'Customer', sortable: true },
              { key: 'optometrist', label: 'Optometrist', sortable: true },
              { key: 'prescription_date', label: 'Date', sortable: true },
              { key: 'right_eye', label: 'Right Eye', sortable: true },
              { key: 'left_eye', label: 'Left Eye', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'expiry_date', label: 'Expiry Date', sortable: true }
            ],
            filters: [
              { key: 'status', label: 'Status', options: ['ACTIVE', 'EXPIRED', 'USED', 'CANCELLED'] },
              { key: 'optometrist', label: 'Optometrist', type: 'select', options: [] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' },
              { key: 'expiryRange', label: 'Expiry Range', type: 'daterange' }
            ],
            actions: ['view', 'edit', 'print', 'renew'],
            exportable: true,
            searchable: true
          }
        },
        {
          name: 'PrescriptionForm',
          props: {
            fields: [
              { key: 'customer_id', label: 'Customer', type: 'select', required: true, options: [] },
              { key: 'optometrist_id', label: 'Optometrist', type: 'select', required: true, options: [] },
              { key: 'prescription_date', label: 'Prescription Date', type: 'date', required: true },
              { key: 'right_eye', label: 'Right Eye', type: 'object', required: true, fields: [
                { key: 'sphere', label: 'Sphere', type: 'number' },
                { key: 'cylinder', label: 'Cylinder', type: 'number' },
                { key: 'axis', label: 'Axis', type: 'number' },
                { key: 'add', label: 'Add', type: 'number' },
                { key: 'pd', label: 'PD', type: 'number' }
              ]},
              { key: 'left_eye', label: 'Left Eye', type: 'object', required: true, fields: [
                { key: 'sphere', label: 'Sphere', type: 'number' },
                { key: 'cylinder', label: 'Cylinder', type: 'number' },
                { key: 'axis', label: 'Axis', type: 'number' },
                { key: 'add', label: 'Add', type: 'number' },
                { key: 'pd', label: 'PD', type: 'number' }
              ]},
              { key: 'frame_type', label: 'Frame Type', type: 'select', options: ['SINGLE_VISION', 'BIFOCAL', 'PROGRESSIVE', 'COMPUTER'] },
              { key: 'lens_type', label: 'Lens Type', type: 'select', options: ['SINGLE_VISION', 'BIFOCAL', 'PROGRESSIVE', 'COMPUTER'] },
              { key: 'expiry_date', label: 'Expiry Date', type: 'date', required: true },
              { key: 'notes', label: 'Notes', type: 'textarea' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 3. POINT OF SALE (POS) SYSTEM
  // ========================================
  
  const posPages = [
    {
      path: '/sales/pos',
      title: 'Point of Sale',
      description: 'Complete POS terminal interface',
      features: [
        'Product Search & Selection',
        'Cart Management',
        'Payment Processing',
        'Receipt Generation',
        'Customer Management',
        'Inventory Integration',
        'Sales Analytics',
        'Shift Management'
      ],
      components: [
        {
          name: 'POSInterface',
          props: {
            sections: [
              { key: 'productSearch', label: 'Product Search', icon: 'Search' },
              { key: 'productGrid', label: 'Product Grid', icon: 'Grid' },
              { key: 'cart', label: 'Shopping Cart', icon: 'ShoppingCart' },
              { key: 'customer', label: 'Customer Info', icon: 'User' },
              { key: 'payment', label: 'Payment', icon: 'CreditCard' },
              { key: 'receipt', label: 'Receipt', icon: 'Receipt' }
            ]
          }
        },
        {
          name: 'ProductSearch',
          props: {
            fields: [
              { key: 'search_term', label: 'Search Products', type: 'text', placeholder: 'Search by name, SKU, or barcode' },
              { key: 'category', label: 'Category', type: 'select', options: [] },
              { key: 'brand', label: 'Brand', type: 'select', options: [] },
              { key: 'price_range', label: 'Price Range', type: 'range' }
            ]
          }
        },
        {
          name: 'CartItem',
          props: {
            fields: [
              { key: 'product_id', label: 'Product', type: 'select', required: true, options: [] },
              { key: 'quantity', label: 'Quantity', type: 'number', required: true, min: 1 },
              { key: 'unit_price', label: 'Unit Price', type: 'number', required: true, min: 0 },
              { key: 'discount', label: 'Discount %', type: 'number', min: 0, max: 100 },
              { key: 'total', label: 'Total', type: 'number', readonly: true }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 4. INVOICE MANAGEMENT
  // ========================================
  
  const invoicePages = [
    {
      path: '/sales/invoices',
      title: 'Invoice Management',
      description: 'Sales invoice generation and management',
      features: [
        'Invoice Generation',
        'Invoice Templates',
        'Invoice Status Tracking',
        'Payment Tracking',
        'Invoice Analytics',
        'Bulk Invoice Operations',
        'Invoice Reports',
        'Invoice Workflow'
      ],
      components: [
        {
          name: 'InvoiceDataGrid',
          props: {
            columns: [
              { key: 'invoice_number', label: 'Invoice Number', sortable: true },
              { key: 'customer_name', label: 'Customer', sortable: true },
              { key: 'invoice_date', label: 'Invoice Date', sortable: true },
              { key: 'due_date', label: 'Due Date', sortable: true },
              { key: 'total_amount', label: 'Total Amount', sortable: true },
              { key: 'paid_amount', label: 'Paid Amount', sortable: true },
              { key: 'balance', label: 'Balance', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'payment_status', label: 'Payment Status', sortable: true }
            ],
            filters: [
              { key: 'status', label: 'Status', options: ['DRAFT', 'SENT', 'PAID', 'OVERDUE', 'CANCELLED'] },
              { key: 'payment_status', label: 'Payment Status', options: ['PENDING', 'PAID', 'PARTIAL', 'OVERDUE'] },
              { key: 'customer', label: 'Customer', type: 'select', options: [] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' },
              { key: 'amountRange', label: 'Amount Range', type: 'range' }
            ],
            actions: ['view', 'edit', 'send', 'pay', 'print'],
            exportable: true,
            searchable: true
          }
        }
      ]
    }
  ];

  // ========================================
  // 5. PAYMENT MANAGEMENT
  // ========================================
  
  const paymentPages = [
    {
      path: '/sales/payments',
      title: 'Payment Management',
      description: 'Payment tracking and management',
      features: [
        'Payment Recording',
        'Payment Methods',
        'Payment Status Tracking',
        'Payment Analytics',
        'Refund Processing',
        'Payment Reports',
        'Payment Reconciliation',
        'Payment Workflow'
      ],
      components: [
        {
          name: 'PaymentDataGrid',
          props: {
            columns: [
              { key: 'payment_id', label: 'Payment ID', sortable: true },
              { key: 'order_id', label: 'Order ID', sortable: true },
              { key: 'customer_name', label: 'Customer', sortable: true },
              { key: 'payment_date', label: 'Payment Date', sortable: true },
              { key: 'amount', label: 'Amount', sortable: true },
              { key: 'payment_method', label: 'Payment Method', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'transaction_id', label: 'Transaction ID', sortable: true },
              { key: 'reference', label: 'Reference', sortable: true }
            ],
            filters: [
              { key: 'status', label: 'Status', options: ['PENDING', 'COMPLETED', 'FAILED', 'REFUNDED'] },
              { key: 'payment_method', label: 'Payment Method', options: ['CASH', 'CARD', 'UPI', 'NET_BANKING', 'WALLET', 'CREDIT'] },
              { key: 'customer', label: 'Customer', type: 'select', options: [] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' },
              { key: 'amountRange', label: 'Amount Range', type: 'range' }
            ],
            actions: ['view', 'edit', 'refund', 'reconcile'],
            exportable: true,
            searchable: true
          }
        }
      ]
    }
  ];

  // ========================================
  // 6. SALES ANALYTICS
  // ========================================
  
  const salesAnalyticsPages = [
    {
      path: '/sales/analytics',
      title: 'Sales Analytics',
      description: 'Comprehensive sales analytics and insights',
      features: [
        'Sales Performance Metrics',
        'Revenue Analytics',
        'Product Performance',
        'Customer Analytics',
        'Sales Trends',
        'Forecasting',
        'Comparative Analysis',
        'Custom Reports'
      ],
      components: [
        {
          name: 'SalesAnalyticsDashboard',
          props: {
            widgets: [
              { key: 'salesMetrics', label: 'Sales Metrics', type: 'stats' },
              { key: 'revenueChart', label: 'Revenue Trends', type: 'chart' },
              { key: 'productPerformance', label: 'Product Performance', type: 'chart' },
              { key: 'customerAnalytics', label: 'Customer Analytics', type: 'chart' },
              { key: 'salesTrends', label: 'Sales Trends', type: 'chart' },
              { key: 'topProducts', label: 'Top Products', type: 'list' },
              { key: 'topCustomers', label: 'Top Customers', type: 'list' },
              { key: 'salesForecast', label: 'Sales Forecast', type: 'chart' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 7. SALES DASHBOARD
  // ========================================
  
  const salesDashboard = [
    {
      path: '/sales/dashboard',
      title: 'Sales Dashboard',
      description: 'Comprehensive sales overview and insights',
      features: [
        'Sales KPIs',
        'Revenue Metrics',
        'Order Statistics',
        'Performance Indicators',
        'Trend Analysis',
        'Quick Actions',
        'Recent Activities',
        'Sales Alerts'
      ],
      components: [
        {
          name: 'SalesDashboard',
          props: {
            widgets: [
              { key: 'salesStats', label: 'Sales Statistics', type: 'stats' },
              { key: 'revenueChart', label: 'Revenue Trends', type: 'chart' },
              { key: 'orderStats', label: 'Order Statistics', type: 'chart' },
              { key: 'performanceMetrics', label: 'Performance Metrics', type: 'chart' },
              { key: 'recentOrders', label: 'Recent Orders', type: 'list' },
              { key: 'salesAlerts', label: 'Sales Alerts', type: 'list' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // COMBINE ALL PAGES
  // ========================================
  
  const allSalesPages = [
    ...salesOrderPages,
    ...prescriptionPages,
    ...posPages,
    ...invoicePages,
    ...paymentPages,
    ...salesAnalyticsPages,
    ...salesDashboard
  ];

  // ========================================
  // GENERATE WIREFRAME SCRIPT
  // ========================================
  
  const generateWireframeScript = () => {
    console.log('📝 Generating Sales Wireframe Script...');
    
    const script = `
// ========================================
// SALES MODULE WIREFRAME SCRIPT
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
  ShoppingBag, 
  Eye, 
  CreditCard, 
  FileText, 
  TrendingUp, 
  BarChart3,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  AlertTriangle,
  CheckCircle,
  Clock,
  Receipt,
  DollarSign,
  Users,
  Package,
  ShoppingCart,
  Grid,
  User
} from 'lucide-react';

// ========================================
// SALES ORDER PAGES
// ========================================

export const SalesOrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDrawer, setShowOrderDrawer] = useState(false);

  const columns = [
    { key: 'order_id', label: 'Order ID', sortable: true },
    { key: 'customer_name', label: 'Customer', sortable: true },
    { key: 'order_date', label: 'Order Date', sortable: true },
    { key: 'total_amount', label: 'Total Amount', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'payment_status', label: 'Payment Status', sortable: true },
    { key: 'sales_person', label: 'Sales Person', sortable: true },
    { key: 'store', label: 'Store', sortable: true },
    { key: 'delivery_date', label: 'Delivery Date', sortable: true }
  ];

  const filters = [
    { key: 'status', label: 'Status', options: ['PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'] },
    { key: 'payment_status', label: 'Payment Status', options: ['PENDING', 'PAID', 'PARTIAL', 'REFUNDED'] },
    { key: 'sales_person', label: 'Sales Person', type: 'select', options: [] },
    { key: 'store', label: 'Store', type: 'select', options: [] },
    { key: 'dateRange', label: 'Date Range', type: 'daterange' },
    { key: 'amountRange', label: 'Amount Range', type: 'range' }
  ];

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderDrawer(true);
  };

  const getStatusBadge = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      CONFIRMED: 'bg-blue-100 text-blue-800',
      PROCESSING: 'bg-purple-100 text-purple-800',
      SHIPPED: 'bg-indigo-100 text-indigo-800',
      DELIVERED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  const getPaymentStatusBadge = (status) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      PAID: 'bg-green-100 text-green-800',
      PARTIAL: 'bg-blue-100 text-blue-800',
      REFUNDED: 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Sales Orders</h1>
            <p className="text-muted-foreground">Complete sales order management</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Order
            </Button>
          </div>
        </div>

        {/* Order Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ShoppingBag className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                  <p className="text-2xl font-bold">1,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold">₹45.6L</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Pending Orders</p>
                  <p className="text-2xl font-bold">89</p>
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
                  <p className="text-2xl font-bold">₹3,125</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sales Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={columns}
              data={orders}
              filters={filters}
              onRowClick={handleViewOrder}
              exportable={true}
              searchable={true}
            />
          </CardContent>
        </Card>

        {/* Order Detail Drawer */}
        <EntityDrawer
          isOpen={showOrderDrawer}
          onClose={() => setShowOrderDrawer(false)}
          title={selectedOrder?.order_id}
          subtitle={selectedOrder?.customer_name}
        >
          {selectedOrder && (
            <div className="space-y-6">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-6">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="items">Items</TabsTrigger>
                  <TabsTrigger value="payment">Payment</TabsTrigger>
                  <TabsTrigger value="shipping">Shipping</TabsTrigger>
                  <TabsTrigger value="notes">Notes</TabsTrigger>
                  <TabsTrigger value="history">History</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Order ID</label>
                      <p className="text-sm text-muted-foreground">{selectedOrder.order_id}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Customer</label>
                      <p className="text-sm text-muted-foreground">{selectedOrder.customer_name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Order Date</label>
                      <p className="text-sm text-muted-foreground">{selectedOrder.order_date}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Total Amount</label>
                      <p className="text-sm text-muted-foreground">₹{selectedOrder.total_amount}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Status</label>
                      <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Payment Status</label>
                      <div className="mt-1">{getPaymentStatusBadge(selectedOrder.payment_status)}</div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="items" className="space-y-4">
                  {/* Order items component */}
                  <div className="text-center py-8">
                    <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Order items will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="payment" className="space-y-4">
                  {/* Payment information component */}
                  <div className="text-center py-8">
                    <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Payment information will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="shipping" className="space-y-4">
                  {/* Shipping information component */}
                  <div className="text-center py-8">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Shipping information will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="notes" className="space-y-4">
                  {/* Order notes component */}
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Order notes will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="history" className="space-y-4">
                  {/* Order history component */}
                  <div className="text-center py-8">
                    <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Order history will be displayed here</p>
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
// PRESCRIPTION PAGES
// ========================================

export const PrescriptionPage = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Prescription Management</h1>
            <p className="text-muted-foreground">Eye prescription and vision data management</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Prescription
          </Button>
        </div>

        {/* Prescription Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Eye className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Prescriptions</p>
                  <p className="text-2xl font-bold">2,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active</p>
                  <p className="text-2xl font-bold">1,892</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Expiring Soon</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold">234</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Prescriptions</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={[
                { key: 'prescription_id', label: 'Prescription ID', sortable: true },
                { key: 'customer_name', label: 'Customer', sortable: true },
                { key: 'optometrist', label: 'Optometrist', sortable: true },
                { key: 'prescription_date', label: 'Date', sortable: true },
                { key: 'right_eye', label: 'Right Eye', sortable: true },
                { key: 'left_eye', label: 'Left Eye', sortable: true },
                { key: 'status', label: 'Status', sortable: true },
                { key: 'expiry_date', label: 'Expiry Date', sortable: true }
              ]}
              data={prescriptions}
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
// POS PAGES
// ========================================

export const POSPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item.product_id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item => 
        item.product_id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity === 0) {
      setCartItems(cartItems.filter(item => item.product_id !== productId));
    } else {
      setCartItems(cartItems.map(item => 
        item.product_id === productId 
          ? { ...item, quantity }
          : item
      ));
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.product_id !== productId));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + tax;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Point of Sale</h1>
            <p className="text-muted-foreground">Complete POS terminal interface</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Clock className="h-4 w-4 mr-2" />
              Shift: 09:00 AM
            </Button>
            <Button variant="outline">
              <User className="h-4 w-4 mr-2" />
              John Doe
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Product Search & Grid */}
          <div className="col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <Input
                      placeholder="Search products by name, SKU, or barcode..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Search className="h-4 w-4 mr-2" />
                    Scan
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4">
                  {products.map((product) => (
                    <Card key={product.id} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="aspect-square bg-gray-100 rounded-lg mb-3"></div>
                        <h3 className="font-medium text-sm">{product.name}</h3>
                        <p className="text-xs text-muted-foreground">{product.sku}</p>
                        <p className="font-bold text-sm">₹{product.price}</p>
                        <Button 
                          size="sm" 
                          className="w-full mt-2"
                          onClick={() => addToCart(product)}
                        >
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cart & Checkout */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Cart ({cartItems.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div key={item.product_id} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground">₹{item.price} × {item.quantity}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                        >
                          -
                        </Button>
                        <span className="text-sm w-8 text-center">{item.quantity}</span>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                        >
                          +
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => removeFromCart(item.product_id)}
                        >
                          ×
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (18%):</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <Button className="w-full">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Card
                    </Button>
                    <Button variant="outline" className="w-full">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Cash
                    </Button>
                  </div>
                  
                  <Button className="w-full mt-2">
                    <Receipt className="h-4 w-4 mr-2" />
                    Complete Sale
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

// ========================================
// SALES DASHBOARD
// ========================================

export const SalesDashboard = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Sales Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive sales overview and insights</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ShoppingBag className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                  <p className="text-2xl font-bold">1,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold">₹45.6L</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-purple-600" />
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
                <TrendingUp className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Avg. Order Value</p>
                  <p className="text-2xl font-bold">₹3,125</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Trends</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Revenue trends chart */}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Top Products</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Top products chart */}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default {
  SalesOrderPage,
  PrescriptionPage,
  POSPage,
  SalesDashboard
};
`;

    return script;
  };

  return {
    pages: allSalesPages,
    generateScript: generateWireframeScript
  };
};

// ========================================
// EXPORT THE WIREFRAME GENERATOR
// ========================================

module.exports = {
  createSalesModuleWireframes
};

console.log('✅ Sales Module Wireframe Script Generated Successfully!');
console.log('📊 Total Pages: 7 main pages with comprehensive features');
console.log('🔧 Features: Sales Orders, Prescriptions, POS, Invoices, Payments, Analytics, Dashboard');
console.log('🎨 UI Components: DataGrid, EntityDrawer, Forms, Charts, Cards, Tabs');
console.log('📱 Responsive: Mobile-first design with desktop optimization');

