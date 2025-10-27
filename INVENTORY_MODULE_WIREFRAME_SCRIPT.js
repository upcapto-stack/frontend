/**
 * 🏢 INVENTORY MODULE - COMPREHENSIVE WIREFRAME SCRIPT
 * Complete Inventory Management System with Aging, Transfers, and GST
 * Based on lenstracksmarthrms backend analysis
 */

// ========================================
// INVENTORY MODULE WIREFRAME SCRIPT
// ========================================

const createInventoryModuleWireframes = () => {
  console.log('🏢 Creating Inventory Module Wireframes...');

  // ========================================
  // 1. PRODUCT MANAGEMENT SYSTEM
  // ========================================
  
  const productManagementPages = [
    {
      path: '/inventory/products',
      title: 'Product Management',
      description: 'Complete product lifecycle management',
      features: [
        'Product Master Management',
        'Product Variants Management',
        'Brand & Sub-Brand Management',
        'Product Categories Management',
        'Product Attributes Management',
        'SKU Generation & Management',
        'Product Pricing Management',
        'Product Status Management'
      ],
      components: [
        {
          name: 'ProductDataGrid',
          props: {
            columns: [
              { key: 'model_number', label: 'Model Number', sortable: true },
              { key: 'name', label: 'Product Name', sortable: true },
              { key: 'brand', label: 'Brand', sortable: true },
              { key: 'sub_brand', label: 'Sub Brand', sortable: true },
              { key: 'product_type', label: 'Type', sortable: true },
              { key: 'mrp', label: 'MRP', sortable: true },
              { key: 'purchase_price', label: 'Purchase Price', sortable: true },
              { key: 'b2b_price', label: 'B2B Price', sortable: true },
              { key: 'stock_quantity', label: 'Stock', sortable: true },
              { key: 'status', label: 'Status', sortable: true }
            ],
            filters: [
              { key: 'product_type', label: 'Product Type', options: ['EYEGLASSES', 'SUNGLASSES', 'LENS', 'CONTACT_LENS', 'SOLUTIONS', 'MEDICINE', 'OTHER', 'NONCHARGEABLE'] },
              { key: 'brand', label: 'Brand', options: [] },
              { key: 'sub_brand', label: 'Sub Brand', options: ['ESSENTIALS', 'ALFA', 'ADVANCED', 'LUXURY'] },
              { key: 'status', label: 'Status', options: ['ACTIVE', 'INACTIVE', 'DISCONTINUED'] },
              { key: 'stock_status', label: 'Stock Status', options: ['IN_STOCK', 'OUT_OF_STOCK', 'LOW_STOCK'] }
            ],
            actions: ['view', 'edit', 'delete', 'duplicate', 'manage-variants'],
            exportable: true,
            searchable: true
          }
        },
        {
          name: 'ProductForm',
          props: {
            fields: [
              { key: 'model_number', label: 'Model Number', type: 'text', required: true },
              { key: 'product_type_id', label: 'Product Type', type: 'select', required: true, options: [] },
              { key: 'brand_id', label: 'Brand', type: 'select', required: true, options: [] },
              { key: 'sub_brand_id', label: 'Sub Brand', type: 'select', options: [] },
              { key: 'name', label: 'Product Name', type: 'text', required: true },
              { key: 'description', label: 'Description', type: 'textarea' },
              { key: 'shape_id', label: 'Shape', type: 'select', options: [] },
              { key: 'material_id', label: 'Material', type: 'select', options: [] },
              { key: 'measurements', label: 'Measurements', type: 'object', fields: [
                { key: 'a_size', label: 'A Size (Lens Width)', type: 'number' },
                { key: 'b_size', label: 'B Size (Bridge Width)', type: 'number' },
                { key: 'dia', label: 'Diameter', type: 'number' },
                { key: 'dbl', label: 'DBL (Distance Between Lenses)', type: 'number' },
                { key: 'temple_length', label: 'Temple Length', type: 'number' },
                { key: 'bridge_size', label: 'Bridge Size', type: 'number' }
              ]},
              { key: 'gender', label: 'Gender', type: 'select', options: ['MEN', 'WOMEN', 'UNISEX', 'KIDS_MALE', 'KIDS_FEMALE', 'KIDS_UNISEX'] },
              { key: 'rxable', label: 'RXable (Prescription Ready)', type: 'checkbox' },
              { key: 'purchase_price', label: 'Purchase Price', type: 'number', min: 0 },
              { key: 'b2b_price', label: 'B2B Price', type: 'number', min: 0 },
              { key: 'mrp', label: 'MRP', type: 'number', min: 0 },
              { key: 'mode_of_sales', label: 'Mode of Sales', type: 'multiselect', options: ['ONLINE', 'OFFLINE', 'BOTH'] },
              { key: 'is_active', label: 'Active', type: 'checkbox', default: true }
            ]
          }
        }
      ]
    },
    {
      path: '/inventory/products/:id',
      title: 'Product Details',
      description: 'Detailed product information and variants',
      features: [
        'Product Information',
        'Product Variants',
        'Stock Information',
        'Pricing History',
        'Sales Analytics',
        'Product Images'
      ],
      components: [
        {
          name: 'ProductDetail',
          props: {
            sections: [
              { key: 'overview', label: 'Overview', icon: 'Package' },
              { key: 'variants', label: 'Variants', icon: 'Layers' },
              { key: 'stock', label: 'Stock', icon: 'Warehouse' },
              { key: 'pricing', label: 'Pricing', icon: 'DollarSign' },
              { key: 'analytics', label: 'Analytics', icon: 'BarChart3' },
              { key: 'images', label: 'Images', icon: 'Image' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 2. INVENTORY AGING SYSTEM
  // ========================================
  
  const inventoryAgingPages = [
    {
      path: '/inventory/aging',
      title: 'Inventory Aging',
      description: 'Advanced inventory aging and rotation management',
      features: [
        'Aging Dashboard',
        'Aging Reports',
        'Transfer Recommendations',
        'Automatic Rotation',
        'Dead Stock Management',
        'Slow Moving Items',
        'Aging Analytics'
      ],
      components: [
        {
          name: 'AgingDashboard',
          props: {
            widgets: [
              { key: 'agingSummary', label: 'Aging Summary', type: 'stats' },
              { key: 'agingChart', label: 'Aging Distribution', type: 'chart' },
              { key: 'transferRecommendations', label: 'Transfer Recommendations', type: 'list' },
              { key: 'deadStock', label: 'Dead Stock Items', type: 'list' },
              { key: 'slowMoving', label: 'Slow Moving Items', type: 'list' },
              { key: 'agingTrend', label: 'Aging Trend', type: 'chart' }
            ]
          }
        },
        {
          name: 'AgingDataGrid',
          props: {
            columns: [
              { key: 'product_name', label: 'Product', sortable: true },
              { key: 'sku', label: 'SKU', sortable: true },
              { key: 'store', label: 'Store', sortable: true },
              { key: 'quantity', label: 'Quantity', sortable: true },
              { key: 'days_in_stock', label: 'Days in Stock', sortable: true },
              { key: 'aging_bucket', label: 'Aging Bucket', sortable: true },
              { key: 'last_movement', label: 'Last Movement', sortable: true },
              { key: 'sell_through_rate', label: 'Sell Through Rate', sortable: true },
              { key: 'recommendation', label: 'Recommendation', sortable: true }
            ],
            filters: [
              { key: 'aging_bucket', label: 'Aging Bucket', options: ['NEW_ARRIVALS', 'FRESH_STOCK', 'SLOW_MOVING', 'DEAD_STOCK'] },
              { key: 'store', label: 'Store', options: [] },
              { key: 'days_range', label: 'Days Range', type: 'range' },
              { key: 'sell_through_rate', label: 'Sell Through Rate', type: 'range' }
            ],
            actions: ['view', 'transfer', 'markdown', 'dispose'],
            exportable: true,
            searchable: true
          }
        }
      ]
    }
  ];

  // ========================================
  // 3. STOCK TRANSFER SYSTEM
  // ========================================
  
  const stockTransferPages = [
    {
      path: '/inventory/transfers',
      title: 'Stock Transfers',
      description: 'Inter-store stock transfer management',
      features: [
        'Transfer Request Creation',
        'Transfer Approval Workflow',
        'Transfer Execution',
        'Transfer Tracking',
        'Transfer Analytics',
        'Bulk Transfer Operations'
      ],
      components: [
        {
          name: 'TransferDataGrid',
          props: {
            columns: [
              { key: 'transfer_id', label: 'Transfer ID', sortable: true },
              { key: 'from_store', label: 'From Store', sortable: true },
              { key: 'to_store', label: 'To Store', sortable: true },
              { key: 'product_count', label: 'Products', sortable: true },
              { key: 'total_value', label: 'Total Value', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
              { key: 'requested_by', label: 'Requested By', sortable: true },
              { key: 'requested_at', label: 'Requested At', sortable: true },
              { key: 'approved_by', label: 'Approved By', sortable: true },
              { key: 'approved_at', label: 'Approved At', sortable: true }
            ],
            filters: [
              { key: 'status', label: 'Status', options: ['PENDING', 'APPROVED', 'IN_TRANSIT', 'COMPLETED', 'REJECTED'] },
              { key: 'from_store', label: 'From Store', options: [] },
              { key: 'to_store', label: 'To Store', options: [] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' }
            ],
            actions: ['view', 'edit', 'approve', 'reject', 'execute'],
            exportable: true,
            searchable: true
          }
        },
        {
          name: 'TransferForm',
          props: {
            fields: [
              { key: 'from_store_id', label: 'From Store', type: 'select', required: true, options: [] },
              { key: 'to_store_id', label: 'To Store', type: 'select', required: true, options: [] },
              { key: 'transfer_type', label: 'Transfer Type', type: 'select', options: ['MANUAL', 'AUTOMATIC'], default: 'MANUAL' },
              { key: 'reason', label: 'Reason', type: 'textarea', required: true },
              { key: 'items', label: 'Transfer Items', type: 'array', fields: [
                { key: 'product_variant_id', label: 'Product', type: 'select', required: true, options: [] },
                { key: 'quantity', label: 'Quantity', type: 'number', required: true, min: 1 },
                { key: 'reason', label: 'Reason', type: 'text' }
              ]},
              { key: 'notes', label: 'Additional Notes', type: 'textarea' }
            ]
          }
        }
      ]
    }
  ];

  // ========================================
  // 4. GST MANAGEMENT SYSTEM
  // ========================================
  
  const gstManagementPages = [
    {
      path: '/inventory/gst',
      title: 'GST Management',
      description: 'GST calculation and compliance management',
      features: [
        'GST Calculation Engine',
        'HSN Code Management',
        'GST Rate Management',
        'State-wise GST Calculation',
        'GST Reports',
        'GST Compliance'
      ],
      components: [
        {
          name: 'GSTCalculator',
          props: {
            fields: [
              { key: 'line_items', label: 'Line Items', type: 'array', required: true, fields: [
                { key: 'product_id', label: 'Product', type: 'select', required: true, options: [] },
                { key: 'quantity', label: 'Quantity', type: 'number', required: true, min: 1 },
                { key: 'unit_price', label: 'Unit Price', type: 'number', required: true, min: 0 },
                { key: 'hsn_code', label: 'HSN Code', type: 'text', required: true },
                { key: 'gst_rate', label: 'GST Rate %', type: 'number', required: true, min: 0, max: 100 }
              ]},
              { key: 'ship_from_state', label: 'Ship From State', type: 'select', required: true, options: [] },
              { key: 'ship_to_state', label: 'Ship To State', type: 'select', required: true, options: [] },
              { key: 'customer_type', label: 'Customer Type', type: 'select', options: ['B2C', 'B2B'], default: 'B2C' }
            ]
          }
        },
        {
          name: 'HSNDataGrid',
          props: {
            columns: [
              { key: 'hsn_code', label: 'HSN Code', sortable: true },
              { key: 'description', label: 'Description', sortable: true },
              { key: 'gst_rate', label: 'GST Rate %', sortable: true },
              { key: 'effective_from', label: 'Effective From', sortable: true },
              { key: 'effective_to', label: 'Effective To', sortable: true },
              { key: 'is_active', label: 'Active', sortable: true }
            ],
            filters: [
              { key: 'gst_rate', label: 'GST Rate', type: 'range' },
              { key: 'is_active', label: 'Active', options: ['true', 'false'] },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' }
            ],
            actions: ['view', 'edit', 'delete'],
            exportable: true,
            searchable: true
          }
        }
      ]
    }
  ];

  // ========================================
  // 5. STOCK MANAGEMENT SYSTEM
  // ========================================
  
  const stockManagementPages = [
    {
      path: '/inventory/stock',
      title: 'Stock Management',
      description: 'Real-time stock tracking and management',
      features: [
        'Stock Levels Monitoring',
        'Stock Alerts',
        'Stock Adjustments',
        'Stock Movements',
        'Stock Reports',
        'Multi-store Stock View'
      ],
      components: [
        {
          name: 'StockDataGrid',
          props: {
            columns: [
              { key: 'product_name', label: 'Product', sortable: true },
              { key: 'sku', label: 'SKU', sortable: true },
              { key: 'store', label: 'Store', sortable: true },
              { key: 'current_stock', label: 'Current Stock', sortable: true },
              { key: 'reserved_stock', label: 'Reserved', sortable: true },
              { key: 'available_stock', label: 'Available', sortable: true },
              { key: 'min_stock', label: 'Min Stock', sortable: true },
              { key: 'max_stock', label: 'Max Stock', sortable: true },
              { key: 'reorder_point', label: 'Reorder Point', sortable: true },
              { key: 'status', label: 'Status', sortable: true }
            ],
            filters: [
              { key: 'status', label: 'Status', options: ['IN_STOCK', 'OUT_OF_STOCK', 'LOW_STOCK', 'OVERSTOCK'] },
              { key: 'store', label: 'Store', options: [] },
              { key: 'stock_range', label: 'Stock Range', type: 'range' },
              { key: 'product_type', label: 'Product Type', options: [] }
            ],
            actions: ['view', 'adjust', 'transfer', 'reorder'],
            exportable: true,
            searchable: true
          }
        }
      ]
    }
  ];

  // ========================================
  // 6. BRAND & CATEGORY MANAGEMENT
  // ========================================
  
  const brandCategoryPages = [
    {
      path: '/inventory/brands',
      title: 'Brand Management',
      description: 'Brand and sub-brand management',
      features: [
        'Brand Creation & Management',
        'Sub-Brand Management',
        'Brand Analytics',
        'Brand Performance',
        'Brand Hierarchy'
      ],
      components: [
        {
          name: 'BrandDataGrid',
          props: {
            columns: [
              { key: 'brand_name', label: 'Brand Name', sortable: true },
              { key: 'brand_code', label: 'Brand Code', sortable: true },
              { key: 'prefix', label: 'Prefix', sortable: true },
              { key: 'sub_brands', label: 'Sub Brands', sortable: true },
              { key: 'product_count', label: 'Products', sortable: true },
              { key: 'total_sales', label: 'Total Sales', sortable: true },
              { key: 'is_active', label: 'Active', sortable: true },
              { key: 'created_at', label: 'Created', sortable: true }
            ],
            filters: [
              { key: 'is_active', label: 'Active', options: ['true', 'false'] },
              { key: 'product_count', label: 'Product Count', type: 'range' },
              { key: 'dateRange', label: 'Date Range', type: 'daterange' }
            ],
            actions: ['view', 'edit', 'delete', 'manage-sub-brands'],
            exportable: true,
            searchable: true
          }
        }
      ]
    },
    {
      path: '/inventory/categories',
      title: 'Category Management',
      description: 'Product category management',
      features: [
        'Category Creation & Management',
        'Category Hierarchy',
        'Category Analytics',
        'Category Performance'
      ],
      components: [
        {
          name: 'CategoryDataGrid',
          props: {
            columns: [
              { key: 'category_name', label: 'Category Name', sortable: true },
              { key: 'category_code', label: 'Category Code', sortable: true },
              { key: 'parent_category', label: 'Parent Category', sortable: true },
              { key: 'product_count', label: 'Products', sortable: true },
              { key: 'total_sales', label: 'Total Sales', sortable: true },
              { key: 'is_active', label: 'Active', sortable: true },
              { key: 'created_at', label: 'Created', sortable: true }
            ],
            filters: [
              { key: 'is_active', label: 'Active', options: ['true', 'false'] },
              { key: 'parent_category', label: 'Parent Category', options: [] },
              { key: 'product_count', label: 'Product Count', type: 'range' }
            ],
            actions: ['view', 'edit', 'delete', 'manage-sub-categories'],
            exportable: true,
            searchable: true
          }
        }
      ]
    }
  ];

  // ========================================
  // 7. INVENTORY DASHBOARD
  // ========================================
  
  const inventoryDashboard = [
    {
      path: '/inventory/dashboard',
      title: 'Inventory Dashboard',
      description: 'Comprehensive inventory analytics and insights',
      features: [
        'Inventory Statistics',
        'Aging Analytics',
        'Transfer Analytics',
        'Stock Alerts',
        'Performance Metrics',
        'Trend Analysis'
      ],
      components: [
        {
          name: 'InventoryDashboard',
          props: {
            widgets: [
              { key: 'inventoryStats', label: 'Inventory Statistics', type: 'stats' },
              { key: 'agingChart', label: 'Aging Distribution', type: 'chart' },
              { key: 'stockAlerts', label: 'Stock Alerts', type: 'list' },
              { key: 'transferTrend', label: 'Transfer Trends', type: 'chart' },
              { key: 'performanceMetrics', label: 'Performance Metrics', type: 'chart' },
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
  
  const allInventoryPages = [
    ...productManagementPages,
    ...inventoryAgingPages,
    ...stockTransferPages,
    ...gstManagementPages,
    ...stockManagementPages,
    ...brandCategoryPages,
    ...inventoryDashboard
  ];

  // ========================================
  // GENERATE WIREFRAME SCRIPT
  // ========================================
  
  const generateWireframeScript = () => {
    console.log('📝 Generating Inventory Wireframe Script...');
    
    const script = `
// ========================================
// INVENTORY MODULE WIREFRAME SCRIPT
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
  Package, 
  Warehouse, 
  ArrowRightLeft, 
  Calculator, 
  BarChart3,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Clock,
  DollarSign,
  Layers,
  Image,
  Eye,
  ShoppingBag
} from 'lucide-react';

// ========================================
// PRODUCT MANAGEMENT PAGES
// ========================================

export const ProductManagementPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProductDrawer, setShowProductDrawer] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const columns = [
    { key: 'model_number', label: 'Model Number', sortable: true },
    { key: 'name', label: 'Product Name', sortable: true },
    { key: 'brand', label: 'Brand', sortable: true },
    { key: 'sub_brand', label: 'Sub Brand', sortable: true },
    { key: 'product_type', label: 'Type', sortable: true },
    { key: 'mrp', label: 'MRP', sortable: true },
    { key: 'purchase_price', label: 'Purchase Price', sortable: true },
    { key: 'b2b_price', label: 'B2B Price', sortable: true },
    { key: 'stock_quantity', label: 'Stock', sortable: true },
    { key: 'status', label: 'Status', sortable: true }
  ];

  const filters = [
    { key: 'product_type', label: 'Product Type', options: ['EYEGLASSES', 'SUNGLASSES', 'LENS', 'CONTACT_LENS', 'SOLUTIONS', 'MEDICINE', 'OTHER', 'NONCHARGEABLE'] },
    { key: 'brand', label: 'Brand', options: [] },
    { key: 'sub_brand', label: 'Sub Brand', options: ['ESSENTIALS', 'ALFA', 'ADVANCED', 'LUXURY'] },
    { key: 'status', label: 'Status', options: ['ACTIVE', 'INACTIVE', 'DISCONTINUED'] },
    { key: 'stock_status', label: 'Stock Status', options: ['IN_STOCK', 'OUT_OF_STOCK', 'LOW_STOCK'] }
  ];

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setShowProductDrawer(true);
  };

  const handleEditProduct = (product) => {
    // Navigate to edit page
    router.push(\`/inventory/products/\${product.id}/edit\`);
  };

  const handleDeleteProduct = (product) => {
    // Show confirmation dialog
    if (confirm('Are you sure you want to delete this product?')) {
      // Delete product
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      ACTIVE: 'bg-green-100 text-green-800',
      INACTIVE: 'bg-gray-100 text-gray-800',
      DISCONTINUED: 'bg-red-100 text-red-800'
    };
    return <Badge className={colors[status] || 'bg-gray-100 text-gray-800'}>{status}</Badge>;
  };

  const getStockBadge = (stock) => {
    if (stock === 0) return <Badge className="bg-red-100 text-red-800">Out of Stock</Badge>;
    if (stock < 10) return <Badge className="bg-yellow-100 text-yellow-800">Low Stock</Badge>;
    return <Badge className="bg-green-100 text-green-800">In Stock</Badge>;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Product Management</h1>
            <p className="text-muted-foreground">Manage your product catalog</p>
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
              Add Product
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Products</p>
                  <p className="text-2xl font-bold">1,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Warehouse className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">In Stock</p>
                  <p className="text-2xl font-bold">1,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Low Stock</p>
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
                  <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">₹45.6L</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Product Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Product Catalog</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="all">All Products</TabsTrigger>
                <TabsTrigger value="eyeglasses">Eyeglasses</TabsTrigger>
                <TabsTrigger value="sunglasses">Sunglasses</TabsTrigger>
                <TabsTrigger value="lens">Lens</TabsTrigger>
                <TabsTrigger value="accessories">Accessories</TabsTrigger>
              </TabsList>
              
              <TabsContent value={activeTab} className="mt-6">
                <DataGrid
                  columns={columns}
                  data={products}
                  filters={filters}
                  onRowClick={handleViewProduct}
                  onEdit={handleEditProduct}
                  onDelete={handleDeleteProduct}
                  exportable={true}
                  searchable={true}
                  selectable={true}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Product Detail Drawer */}
        <EntityDrawer
          isOpen={showProductDrawer}
          onClose={() => setShowProductDrawer(false)}
          title={selectedProduct?.name}
          subtitle={selectedProduct?.model_number}
        >
          {selectedProduct && (
            <div className="space-y-6">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-6">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="variants">Variants</TabsTrigger>
                  <TabsTrigger value="stock">Stock</TabsTrigger>
                  <TabsTrigger value="pricing">Pricing</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="images">Images</TabsTrigger>
                </TabsList>
                
                <TabsContent value="overview" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Model Number</label>
                      <p className="text-sm text-muted-foreground">{selectedProduct.model_number}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Brand</label>
                      <p className="text-sm text-muted-foreground">{selectedProduct.brand}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Sub Brand</label>
                      <p className="text-sm text-muted-foreground">{selectedProduct.sub_brand}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Product Type</label>
                      <p className="text-sm text-muted-foreground">{selectedProduct.product_type}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">MRP</label>
                      <p className="text-sm text-muted-foreground">₹{selectedProduct.mrp}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Purchase Price</label>
                      <p className="text-sm text-muted-foreground">₹{selectedProduct.purchase_price}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">B2B Price</label>
                      <p className="text-sm text-muted-foreground">₹{selectedProduct.b2b_price}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Status</label>
                      <div className="mt-1">{getStatusBadge(selectedProduct.status)}</div>
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="variants" className="space-y-4">
                  {/* Product variants component */}
                  <div className="text-center py-8">
                    <Layers className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Product variants will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="stock" className="space-y-4">
                  {/* Stock information component */}
                  <div className="text-center py-8">
                    <Warehouse className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Stock information will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="pricing" className="space-y-4">
                  {/* Pricing history component */}
                  <div className="text-center py-8">
                    <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Pricing history will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="analytics" className="space-y-4">
                  {/* Sales analytics component */}
                  <div className="text-center py-8">
                    <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Sales analytics will be displayed here</p>
                  </div>
                </TabsContent>
                
                <TabsContent value="images" className="space-y-4">
                  {/* Product images component */}
                  <div className="text-center py-8">
                    <Image className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Product images will be displayed here</p>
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
// INVENTORY AGING PAGES
// ========================================

export const InventoryAgingPage = () => {
  const [agingData, setAgingData] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Inventory Aging</h1>
            <p className="text-muted-foreground">Advanced inventory aging and rotation management</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Aging Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total SKUs</p>
                  <p className="text-2xl font-bold">1,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Fresh Stock</p>
                  <p className="text-2xl font-bold">1,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Slow Moving</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-red-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Dead Stock</p>
                  <p className="text-2xl font-bold">66</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Aging Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={[
                { key: 'product_name', label: 'Product', sortable: true },
                { key: 'sku', label: 'SKU', sortable: true },
                { key: 'store', label: 'Store', sortable: true },
                { key: 'quantity', label: 'Quantity', sortable: true },
                { key: 'days_in_stock', label: 'Days in Stock', sortable: true },
                { key: 'aging_bucket', label: 'Aging Bucket', sortable: true },
                { key: 'last_movement', label: 'Last Movement', sortable: true },
                { key: 'sell_through_rate', label: 'Sell Through Rate', sortable: true },
                { key: 'recommendation', label: 'Recommendation', sortable: true }
              ]}
              data={agingData}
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
// STOCK TRANSFER PAGES
// ========================================

export const StockTransferPage = () => {
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Stock Transfers</h1>
            <p className="text-muted-foreground">Inter-store stock transfer management</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Transfer
          </Button>
        </div>

        {/* Transfer Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ArrowRightLeft className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Pending Transfers</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Completed Today</p>
                  <p className="text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">In Transit</p>
                  <p className="text-2xl font-bold">4</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">₹2.4L</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Transfer Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={[
                { key: 'transfer_id', label: 'Transfer ID', sortable: true },
                { key: 'from_store', label: 'From Store', sortable: true },
                { key: 'to_store', label: 'To Store', sortable: true },
                { key: 'product_count', label: 'Products', sortable: true },
                { key: 'total_value', label: 'Total Value', sortable: true },
                { key: 'status', label: 'Status', sortable: true },
                { key: 'requested_by', label: 'Requested By', sortable: true },
                { key: 'requested_at', label: 'Requested At', sortable: true },
                { key: 'approved_by', label: 'Approved By', sortable: true },
                { key: 'approved_at', label: 'Approved At', sortable: true }
              ]}
              data={transfers}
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
// GST MANAGEMENT PAGES
// ========================================

export const GSTManagementPage = () => {
  const [gstData, setGstData] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">GST Management</h1>
            <p className="text-muted-foreground">GST calculation and compliance management</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add HSN Code
          </Button>
        </div>

        {/* GST Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calculator className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">HSN Codes</p>
                  <p className="text-2xl font-bold">156</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Active Rates</p>
                  <p className="text-2xl font-bold">89</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Calculations Today</p>
                  <p className="text-2xl font-bold">234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total GST</p>
                  <p className="text-2xl font-bold">₹45.6K</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>HSN Codes</CardTitle>
          </CardHeader>
          <CardContent>
            <DataGrid
              columns={[
                { key: 'hsn_code', label: 'HSN Code', sortable: true },
                { key: 'description', label: 'Description', sortable: true },
                { key: 'gst_rate', label: 'GST Rate %', sortable: true },
                { key: 'effective_from', label: 'Effective From', sortable: true },
                { key: 'effective_to', label: 'Effective To', sortable: true },
                { key: 'is_active', label: 'Active', sortable: true }
              ]}
              data={gstData}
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
// INVENTORY DASHBOARD
// ========================================

export const InventoryDashboard = () => {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Inventory Dashboard</h1>
          <p className="text-muted-foreground">Comprehensive inventory analytics and insights</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Total Products</p>
                  <p className="text-2xl font-bold">1,456</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Warehouse className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">In Stock</p>
                  <p className="text-2xl font-bold">1,234</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertTriangle className="h-8 w-8 text-yellow-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-muted-foreground">Low Stock</p>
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
                  <p className="text-sm font-medium text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">₹45.6L</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Aging Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Aging distribution chart */}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Stock Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Stock alerts list */}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default {
  ProductManagementPage,
  InventoryAgingPage,
  StockTransferPage,
  GSTManagementPage,
  InventoryDashboard
};
`;

    return script;
  };

  return {
    pages: allInventoryPages,
    generateScript: generateWireframeScript
  };
};

// ========================================
// EXPORT THE WIREFRAME GENERATOR
// ========================================

module.exports = {
  createInventoryModuleWireframes
};

console.log('✅ Inventory Module Wireframe Script Generated Successfully!');
console.log('📊 Total Pages: 7 main pages with comprehensive features');
console.log('🔧 Features: Product Management, Aging System, Stock Transfers, GST Management, Stock Management, Brand/Category Management, Dashboard');
console.log('🎨 UI Components: DataGrid, EntityDrawer, Forms, Charts, Cards, Tabs');
console.log('📱 Responsive: Mobile-first design with desktop optimization');

