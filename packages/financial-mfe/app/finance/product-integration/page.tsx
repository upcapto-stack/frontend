'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Search,
  Plus,
  Package,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
  RefreshCw,
  Download,
  BarChart3,
  Settings
} from 'lucide-react';

interface ProductStats {
  totalProducts: number;
  activeProducts: number;
  totalVariants: number;
  lowStockItems: number;
}

interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  unitPrice: number;
  quantity: number;
  total: number;
  tax: number;
  status: 'active' | 'inactive' | 'out_of_stock';
}

interface TransactionSummary {
  subtotal: number;
  tax: number;
  total: number;
}

const ProductIntegration = () => {
  const [stats] = useState<ProductStats>({
    totalProducts: 2500,
    activeProducts: 2200,
    totalVariants: 5800,
    lowStockItems: 45
  });

  const [selectedProducts, setSelectedProducts] = useState<Product[]>([
    {
      id: '1',
      sku: 'LP001',
      name: 'Laptop',
      category: 'Electronics',
      unitPrice: 50000,
      quantity: 2,
      total: 100000,
      tax: 18000,
      status: 'active'
    },
    {
      id: '2',
      sku: 'MS001',
      name: 'Mouse',
      category: 'Accessories',
      unitPrice: 500,
      quantity: 5,
      total: 2500,
      tax: 450,
      status: 'active'
    },
    {
      id: '3',
      sku: 'KB001',
      name: 'Keyboard',
      category: 'Accessories',
      unitPrice: 1500,
      quantity: 3,
      total: 4500,
      tax: 810,
      status: 'active'
    }
  ]);

  const [transactionSummary] = useState<TransactionSummary>({
    subtotal: 107000,
    tax: 19260,
    total: 126260
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [showProductSearch, setShowProductSearch] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'inactive':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'out_of_stock':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-yellow-100 text-yellow-800';
      case 'out_of_stock':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleQuantityChange = (productId: string, quantity: number) => {
    setSelectedProducts(prev => prev.map(product => {
      if (product.id === productId) {
        const newTotal = product.unitPrice * quantity;
        const newTax = (newTotal * 18) / 100;
        return {
          ...product,
          quantity,
          total: newTotal,
          tax: newTax
        };
      }
      return product;
    }));
  };

  const handleRemoveProduct = (productId: string) => {
    setSelectedProducts(prev => prev.filter(product => product.id !== productId));
  };

  const handleProcessTransaction = () => {
    console.log('Processing transaction with products:', selectedProducts);
    // Handle transaction processing logic here
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📦 Product Integration</h1>
            <p className="text-gray-600 mt-2">Product catalog integration with financial transactions</p>
          </div>
        </div>
      </div>

      {/* Product Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-blue-600">{stats.totalProducts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">{stats.activeProducts}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-purple-600">{stats.totalVariants}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <Package className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-sm border border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
                <p className="text-2xl font-bold text-red-600">{stats.lowStockItems}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-full">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
            </div>
            <Button size="sm" variant="outline" className="mt-2">
              <Eye className="h-3 w-3 mr-1" />
              View Details
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Selection */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🔍 Product Selection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <Button 
              onClick={() => setShowProductSearch(true)}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Products to Transaction
            </Button>

            <div className="space-y-3">
              <h4 className="font-medium text-gray-900">Selected Products:</h4>
              {selectedProducts.map((product) => (
                <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(product.status)}
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {product.name} ({product.sku})
                      </p>
                      <p className="text-xs text-gray-500">{product.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      value={product.quantity}
                      onChange={(e) => handleQuantityChange(product.id, parseInt(e.target.value) || 0)}
                      className="w-16 px-2 py-1 text-sm border border-gray-300 rounded"
                      min="1"
                    />
                    <span className="text-sm text-gray-600">× ₹{product.unitPrice.toLocaleString()}</span>
                    <span className="text-sm font-medium text-gray-900">₹{product.total.toLocaleString()}</span>
                    <Button size="sm" variant="outline" onClick={() => handleRemoveProduct(product.id)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Transaction Summary */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">💰 Transaction Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-medium">₹{transactionSummary.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax (18%):</span>
                <span className="font-medium">₹{transactionSummary.tax.toLocaleString()}</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-semibold text-gray-900">Total:</span>
                <span className="font-bold text-lg">₹{transactionSummary.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-gray-900">Transaction Details:</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Customer:</span>
                  <span className="font-medium">Raj Kumar</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="font-medium">Cash</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Reference:</span>
                  <span className="font-medium">TXN-001</span>
                </div>
              </div>
            </div>

            <Button 
              onClick={handleProcessTransaction}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Process Transaction
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Product Search Modal */}
      {showProductSearch && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">🔍 Search Products</h3>
              <Button variant="outline" size="sm" onClick={() => setShowProductSearch(false)}>
                <XCircle className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products by name, SKU, or category..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { sku: 'LP001', name: 'Laptop', category: 'Electronics', price: 50000, stock: 10 },
                  { sku: 'MS001', name: 'Mouse', category: 'Accessories', price: 500, stock: 50 },
                  { sku: 'KB001', name: 'Keyboard', category: 'Accessories', price: 1500, stock: 25 },
                  { sku: 'MN001', name: 'Monitor', category: 'Electronics', price: 25000, stock: 15 },
                  { sku: 'HD001', name: 'Hard Drive', category: 'Storage', price: 8000, stock: 30 },
                  { sku: 'RM001', name: 'RAM', category: 'Memory', price: 4000, stock: 40 }
                ].map((product, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900">{product.name}</h4>
                        <p className="text-sm text-gray-500">{product.sku}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        {product.stock} in stock
                      </Badge>
                    </div>
                    <div className="space-y-1 mb-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Category:</span>
                        <span className="font-medium">{product.category}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Price:</span>
                        <span className="font-medium">₹{product.price.toLocaleString()}</span>
                      </div>
                    </div>
                    <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-3 w-3 mr-1" />
                      Add to Transaction
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductIntegration;
