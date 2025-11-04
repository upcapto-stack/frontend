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
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Product Integration</h1>
              <p className="text-gray-600 mt-1">Integrate products with financial transactions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalProducts.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">
              {stats.activeProducts} active
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Variants</CardTitle>
            <Settings className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalVariants.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.lowStockItems}</div>
            <p className="text-xs text-gray-600 mt-1">
              Requires attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transaction Total</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">₹{transactionSummary.total.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">
              Current transaction
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Selection */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Package className="h-5 w-5" />
                  <span>Selected Products ({selectedProducts.length})</span>
                </CardTitle>
                <Button onClick={() => setShowProductSearch(true)} variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Product
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {selectedProducts.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No products selected</p>
                  <Button onClick={() => setShowProductSearch(true)} className="mt-4">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {selectedProducts.map((product) => (
                    <div key={product.id} className="p-4 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold text-gray-900">{product.name}</h3>
                            <Badge variant="outline">{product.sku}</Badge>
                            <Badge className={getStatusColor(product.status)}>
                              <span className="flex items-center space-x-1">
                                {getStatusIcon(product.status)}
                                <span className="capitalize">{product.status.replace('_', ' ')}</span>
                              </span>
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{product.category}</p>
                          <div className="flex items-center space-x-4 text-sm">
                            <span className="text-gray-600">Unit Price:</span>
                            <span className="font-medium">₹{product.unitPrice.toLocaleString()}</span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveProduct(product.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t">
                        <div className="flex items-center space-x-2">
                          <label className="text-sm text-gray-600">Quantity:</label>
                          <input
                            type="number"
                            min="1"
                            value={product.quantity}
                            onChange={(e) => handleQuantityChange(product.id, parseInt(e.target.value) || 1)}
                            className="w-20 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-600">Subtotal: <span className="font-medium">₹{product.total.toLocaleString()}</span></div>
                          <div className="text-sm text-gray-600">Tax (18%): <span className="font-medium">₹{product.tax.toLocaleString()}</span></div>
                          <div className="text-lg font-bold text-gray-900 mt-1">
                            ₹{(product.total + product.tax).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Transaction Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5" />
                <span>Transaction Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">₹{transactionSummary.subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax (18%):</span>
                    <span className="font-medium">₹{transactionSummary.tax.toLocaleString()}</span>
                  </div>
                  <div className="pt-3 border-t">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold text-gray-900">Total:</span>
                      <span className="text-2xl font-bold text-blue-600">₹{transactionSummary.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="pt-4 space-y-2">
                  <Button onClick={handleProcessTransaction} className="w-full" size="lg">
                    Process Transaction
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Export Summary
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductIntegration;