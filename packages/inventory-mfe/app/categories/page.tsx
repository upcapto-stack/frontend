'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Tag, 
  Search, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  Package,
  Download,
  RefreshCw,
  Filter,
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen
} from 'lucide-react';

interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  level: number;
  path: string;
  itemCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
  children?: Category[];
}

export default function CategoriesManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: '',
    parentId: '',
    status: 'active'
  });

  const [categories, setCategories] = useState<Category[]>([
    {
      id: '1',
      name: 'Electronics',
      description: 'Electronic devices and components',
      level: 1,
      path: '/Electronics',
      itemCount: 650,
      status: 'active',
      createdAt: '2023-01-01',
      children: [
        {
          id: '1-1',
          name: 'Computers',
          description: 'Desktop and laptop computers',
          parentId: '1',
          level: 2,
          path: '/Electronics/Computers',
          itemCount: 200,
          status: 'active',
          createdAt: '2023-01-02',
          children: [
            {
              id: '1-1-1',
              name: 'Laptops',
              description: 'Portable computers',
              parentId: '1-1',
              level: 3,
              path: '/Electronics/Computers/Laptops',
              itemCount: 120,
              status: 'active',
              createdAt: '2023-01-03'
            },
            {
              id: '1-1-2',
              name: 'Desktops',
              description: 'Desktop computers',
              parentId: '1-1',
              level: 3,
              path: '/Electronics/Computers/Desktops',
              itemCount: 80,
              status: 'active',
              createdAt: '2023-01-04'
            }
          ]
        },
        {
          id: '1-2',
          name: 'Accessories',
          description: 'Computer and electronic accessories',
          parentId: '1',
          level: 2,
          path: '/Electronics/Accessories',
          itemCount: 300,
          status: 'active',
          createdAt: '2023-01-05'
        }
      ]
    },
    {
      id: '2',
      name: 'Furniture',
      description: 'Office and home furniture',
      level: 1,
      path: '/Furniture',
      itemCount: 400,
      status: 'active',
      createdAt: '2023-01-06',
      children: [
        {
          id: '2-1',
          name: 'Office Furniture',
          description: 'Office desks, chairs, and storage',
          parentId: '2',
          level: 2,
          path: '/Furniture/Office Furniture',
          itemCount: 250,
          status: 'active',
          createdAt: '2023-01-07'
        },
        {
          id: '2-2',
          name: 'Home Furniture',
          description: 'Home furniture and decor',
          parentId: '2',
          level: 2,
          path: '/Furniture/Home Furniture',
          itemCount: 150,
          status: 'active',
          createdAt: '2023-01-08'
        }
      ]
    },
    {
      id: '3',
      name: 'Stationery',
      description: 'Office supplies and stationery',
      level: 1,
      path: '/Stationery',
      itemCount: 200,
      status: 'active',
      createdAt: '2023-01-09'
    },
    {
      id: '4',
      name: 'Office Supplies',
      description: 'General office supplies',
      level: 1,
      path: '/Office Supplies',
      itemCount: 100,
      status: 'active',
      createdAt: '2023-01-10'
    }
  ]);

  const filteredCategories = categories.filter(category => {
    const matchesSearch = category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         category.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || category.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const toggleExpanded = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const renderCategoryTree = (categories: Category[], level: number = 0) => {
    return categories.map((category) => (
      <div key={category.id} className="space-y-2">
        <div className={`flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 ${
          level > 0 ? `ml-${level * 4}` : ''
        }`}>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => toggleExpanded(category.id)}
              className="p-1 hover:bg-gray-200 rounded"
            >
              {category.children && category.children.length > 0 ? (
                expandedCategories.has(category.id) ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )
              ) : (
                <div className="w-4 h-4" />
              )}
            </button>
            <div className="flex items-center space-x-2">
              {category.children && category.children.length > 0 ? (
                expandedCategories.has(category.id) ? (
                  <FolderOpen className="h-5 w-5 text-blue-600" />
                ) : (
                  <Folder className="h-5 w-5 text-blue-600" />
                )
              ) : (
                <Tag className="h-5 w-5 text-gray-600" />
              )}
              <div>
                <h3 className="font-medium text-gray-900">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.description}</p>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-xs text-gray-500">Level {category.level}</span>
                  <span className="text-xs text-gray-500">{category.itemCount} items</span>
                  <span className="text-xs text-gray-500">{category.path}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusBadge(category.status)}
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {category.children && expandedCategories.has(category.id) && (
          <div className="ml-6">
            {renderCategoryTree(category.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  const handleAddCategory = () => {
    if (newCategory.name) {
      const category: Category = {
        id: Date.now().toString(),
        ...newCategory,
        status: newCategory.status === 'inactive' ? 'inactive' : 'active',
        level: newCategory.parentId ? 2 : 1,
        path: newCategory.parentId ? `/${newCategory.name}` : `/${newCategory.name}`,
        itemCount: 0,
        createdAt: new Date().toISOString().split('T')[0]
      };
      
      setCategories([...categories, category]);
      setNewCategory({
        name: '',
        description: '',
        parentId: '',
        status: 'active'
      });
      setShowAddForm(false);
    }
  };

  const getParentCategories = () => {
    return categories.filter(cat => cat.level === 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🏷️ Category Management</h1>
            <p className="text-gray-600 mt-2">Organize your inventory with hierarchical categories</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Category
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Categories</p>
                <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
              </div>
              <Tag className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Categories</p>
                <p className="text-2xl font-bold text-green-600">
                  {categories.filter(c => c.status === 'active').length}
                </p>
              </div>
              <Package className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Items</p>
                <p className="text-2xl font-bold text-purple-600">
                  {categories.reduce((sum, c) => sum + c.itemCount, 0)}
                </p>
              </div>
              <Package className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Max Depth</p>
                <p className="text-2xl font-bold text-orange-600">
                  {Math.max(...categories.map(c => c.level))}
                </p>
              </div>
              <Tag className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Categories Tree */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Category Hierarchy</CardTitle>
                <div className="flex items-center space-x-2">
                  <select 
                    value={statusFilter} 
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {renderCategoryTree(filteredCategories)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Category Form */}
        <div>
          {showAddForm && (
            <Card>
              <CardHeader>
                <CardTitle>Add New Category</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="category-name">Category Name *</Label>
                  <Input
                    id="category-name"
                    value={newCategory.name}
                    onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                    placeholder="Electronics"
                  />
                </div>
                <div>
                  <Label htmlFor="category-description">Description</Label>
                  <Textarea
                    id="category-description"
                    value={newCategory.description}
                    onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                    placeholder="Electronic devices and components"
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="parent-category">Parent Category</Label>
                  <select
                    id="parent-category"
                    value={newCategory.parentId}
                    onChange={(e) => setNewCategory({...newCategory, parentId: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="">No Parent (Root Category)</option>
                    {getParentCategories().map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="category-status">Status</Label>
                  <select
                    id="category-status"
                    value={newCategory.status}
                    onChange={(e) => setNewCategory({...newCategory, status: e.target.value as 'active' | 'inactive'})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleAddCategory}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Category
                  </Button>
                  <Button 
                    onClick={() => setShowAddForm(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Category Statistics */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Category Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Categories:</span>
                <span className="font-medium">{categories.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Active Categories:</span>
                <span className="font-medium text-green-600">
                  {categories.filter(c => c.status === 'active').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Root Categories:</span>
                <span className="font-medium">
                  {categories.filter(c => c.level === 1).length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Sub Categories:</span>
                <span className="font-medium">
                  {categories.filter(c => c.level > 1).length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Items:</span>
                <span className="font-medium">
                  {categories.reduce((sum, c) => sum + c.itemCount, 0)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Package className="h-4 w-4 mr-2" />
                Manage Hierarchy
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Export Categories
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Tree
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}