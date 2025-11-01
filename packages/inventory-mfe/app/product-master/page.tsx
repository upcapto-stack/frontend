'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handleBarChart3classNameh4w4mr2Analytics = () => {
    console.log('<BarChart3 className="h-4 w-4 mr-2" />
              Analytics clicked');
    // TODO: Implement <BarChart3 className="h-4 w-4 mr-2" />
              Analytics functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Buttonvariant="outline" onClick={handleBarChart3classNameh4w4mr2Analytics}>
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

            'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handleDownloadclassNameh4w4mr2Export = () => {
    console.log('<Download className="h-4 w-4 mr-2" />
              Export clicked');
    // TODO: Implement <Download className="h-4 w-4 mr-2" />
              Export functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Buttonvariant="outline" onClick={handleDownloadclassNameh4w4mr2Export}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handleFilterclassNameh4w4mr2Filter = () => {
    console.log('<Filter className="h-4 w-4 mr-2" />
                Filter clicked');
    // TODO: Implement <Filter className="h-4 w-4 mr-2" />
                Filter functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filter}>
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

              'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handleRefreshCwclassNameh4w4mr2Refresh = () => {
    console.log('<RefreshCw className="h-4 w-4 mr-2" />
                Refresh clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4 mr-2" />
                Refresh functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Buttonvariant="outline" size="sm" onClick={handleRefreshCwclassNameh4w4mr2Refresh}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handlePrevious = () => {
    console.log('◀️ Previous clicked');
    // TODO: Implement ◀️ Previous functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Buttonvariant="outline" disabled onClick={handlePrevious}>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                  <div className="flex items-center space-x-2">
                    'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handle1 = () => {
    console.log('1 clicked');
    // TODO: Implement 1 functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Buttonvariant="outline" size="sm" onClick={handle1}>1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                    'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handle2 = () => {
    console.log('2 clicked');
    // TODO: Implement 2 functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Buttonvariant="outline" size="sm" onClick={handle2}>2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                    'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handle3 = () => {
    console.log('3 clicked');
    // TODO: Implement 3 functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Buttonvariant="outline" size="sm" onClick={handle3}>3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                    'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handle4 = () => {
    console.log('4 clicked');
    // TODO: Implement 4 functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Buttonvariant="outline" size="sm" onClick={handle4}>4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                    'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handle5 = () => {
    console.log('5 clicked');
    // TODO: Implement 5 functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Buttonvariant="outline" size="sm" onClick={handle5}>5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                  </div>
                  'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handleNext = () => {
    console.log('Next ▶️ clicked');
    // TODO: Implement Next ▶️ functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Buttonvariant="outline" onClick={handleNext}>
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handlePlusclassNameh4w4mr2AddCategory = () => {
    console.log('<Plus className="h-4 w-4 mr-2" />
                      Add Category clicked');
    // TODO: Implement <Plus className="h-4 w-4 mr-2" />
                      Add Category functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <ButtonclassName="bg-blue-600 hover:bg-blue-700" onClick={handlePlusclassNameh4w4mr2AddCategory}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                    'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handleLayersclassNameh4w4mr2ManageHierarchy = () => {
    console.log('<Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy clicked');
    // TODO: Implement <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Buttonvariant="outline" onClick={handleLayersclassNameh4w4mr2ManageHierarchy}>
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handleEyeclassNameh4w4 = () => {
    console.log('<Eye className="h-4 w-4" /> clicked');
    // TODO: Implement <Eye className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Buttonvariant="outline" size="sm" onClick={handleEyeclassNameh4w4}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                            'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handleEditclassNameh4w4 = () => {
    console.log('<Edit className="h-4 w-4" /> clicked');
    // TODO: Implement <Edit className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Buttonvariant="outline" size="sm" onClick={handleEditclassNameh4w4}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm" className="text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                            'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Package, 
  Search, 
  Plus, 
  BarChart3, 
  Download, 
  Eye, 
  Edit, 
  Trash2,
  Filter,
  RefreshCw,
  Tag,
  Layers
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  type: string;
  brand: string;
  variants: number;
  status: 'active' | 'inactive';
  category: string;
  createdAt: string;
  lastUpdated: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  itemCount: number;
  status: 'active' | 'inactive';
}

export default function ProductMaster() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('products');

  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Dell Laptop',
      type: 'Hardware',
      brand: 'Dell',
      variants: 3,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-01',
      lastUpdated: '2024-01-15'
    },
    {
      id: '2',
      name: 'Office Chair',
      type: 'Furniture',
      brand: 'IKEA',
      variants: 5,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-02',
      lastUpdated: '2024-01-16'
    },
    {
      id: '3',
      name: 'HP Printer',
      type: 'Hardware',
      brand: 'HP',
      variants: 2,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-03',
      lastUpdated: '2024-01-17'
    },
    {
      id: '4',
      name: 'Samsung Monitor',
      type: 'Hardware',
      brand: 'Samsung',
      variants: 4,
      status: 'active',
      category: 'Electronics',
      createdAt: '2024-01-04',
      lastUpdated: '2024-01-18'
    },
    {
      id: '5',
      name: 'Wooden Desk',
      type: 'Furniture',
      brand: 'Local',
      variants: 1,
      status: 'active',
      category: 'Furniture',
      createdAt: '2024-01-05',
      lastUpdated: '2024-01-19'
    }
  ]);

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      itemCount: 650,
      status: 'active'
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      itemCount: 400,
      status: 'active'
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      itemCount: 200,
      status: 'active'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      itemCount: 100,
      status: 'active'
    },
    {
      id: '5',
      name: 'IT Equipment',
      description: 'IT hardware and software',
      level: 1,
      itemCount: 150,
      status: 'active'
    }
  ]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const handleAddProduct = () => {
    console.log('Add new product');
    // Implement add product logic
  };

  const handleEditProduct = (productId: string) => {
    console.log('Edit product:', productId);
    // Implement edit product logic
  };

  const handleDeleteProduct = (productId: string) => {
    console.log('Delete product:', productId);
    // Implement delete product logic
  };

  const handleViewProduct = (productId: string) => {
    console.log('View product:', productId);
    // Implement view product logic
  };

  
  const handleTrash2classNameh4w4 = () => {
    console.log('<Trash2 className="h-4 w-4" /> clicked');
    // TODO: Implement <Trash2 className="h-4 w-4" /> functionality
  };
return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 Product Master Management</h1>
            <p className="text-gray-600 mt-2">Manage your product catalog, categories, and specifications</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={handleAddProduct} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button variant="outline">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 overflow-x-auto">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'outline'}
            onClick={() => setSelectedCategory('all')}
            size="sm"
          >
            All Categories
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.name ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.name)}
              size="sm"
            >
              {category.name} ({category.itemCount})
            </Button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product Master</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="products" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing {filteredProducts.length} of {products.length} products
                  </p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Page 1 of 5</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Product Name</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Type</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Brand</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Variants</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Category</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Last Updated</th>
                        <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4 font-medium">{product.name}</td>
                          <td className="py-3 px-4 text-gray-600">{product.type}</td>
                          <td className="py-3 px-4 text-gray-600">{product.brand}</td>
                          <td className="py-3 px-4">
                            <Badge variant="outline">{product.variants}</Badge>
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(product.status)}</td>
                          <td className="py-3 px-4 text-gray-600">{product.category}</td>
                          <td className="py-3 px-4 text-gray-600">{product.lastUpdated}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-2">
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleViewProduct(product.id)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleEditProduct(product.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => handleDeleteProduct(product.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between mt-6">
                  <Button variant="outline" disabled>
                    ◀️ Previous
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">1</Button>
                    <Button variant="outline" size="sm">2</Button>
                    <Button variant="outline" size="sm">3</Button>
                    <Button variant="outline" size="sm">4</Button>
                    <Button variant="outline" size="sm">5</Button>
                  </div>
                  <Button variant="outline">
                    Next ▶️
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="categories" className="mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Category
                    </Button>
                    <Button variant="outline">
                      <Layers className="h-4 w-4 mr-2" />
                      Manage Hierarchy
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {categories.length} categories
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categories.map((category) => (
                    <Card key={category.id}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              <Tag className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">{category.name}</h3>
                              <p className="text-sm text-gray-600">Level {category.level}</p>
                            </div>
                          </div>
                          <Badge variant="outline">{category.itemCount} items</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Buttonvariant="outline" size="sm" className="text-red-600" onClick={handleTrash2classNameh4w4}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

                          </div>
                          <Badge className={category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                            {category.status === 'active' ? '🟢 Active' : '⚪ Inactive'}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Products</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
              </div>
              <Package className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Products</p>
                <p className="text-2xl font-bold text-green-600">
                  {products.filter(p => p.status === 'active').length}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Variants</p>
                <p className="text-2xl font-bold text-orange-600">
                  {products.reduce((sum, product) => sum + product.variants, 0)}
                </p>
              </div>
              <Layers className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
