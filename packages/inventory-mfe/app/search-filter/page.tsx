'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Search, 
  Filter, 
  RotateCcw, 
  Save, 
  X,
  Calendar,
  DollarSign,
  Package,
  MapPin,
  Tag,
  Building
} from 'lucide-react';

interface SearchFilters {
  searchTerm: string;
  category: string;
  brand: string;
  status: string;
  location: string;
  stockLevel: string;
  priceMin: number;
  priceMax: number;
  supplier: string;
  dateFrom: string;
  dateTo: string;
  sortBy: string;
  sortOrder: string;
}

type SavedSearchEntry = { id: string; name: string; filters: Record<string, unknown> }

export default function AdvancedSearchFilter() {
  const [filters, setFilters] = useState<SearchFilters>({
    searchTerm: '',
    category: 'all',
    brand: 'all',
    status: 'all',
    location: 'all',
    stockLevel: 'all',
    priceMin: 0,
    priceMax: 100000,
    supplier: 'all',
    dateFrom: '',
    dateTo: '',
    sortBy: 'name',
    sortOrder: 'asc'
  });

  const [savedSearches, setSavedSearches] = useState<SavedSearchEntry[]>([
    { id: '1', name: 'Low Stock Electronics', filters: { category: 'electronics', stockLevel: 'low' } },
    { id: '2', name: 'High Value Items', filters: { priceMin: 50000, priceMax: 1000000 } },
    { id: '3', name: 'Out of Stock', filters: { stockLevel: 'out' } }
  ]);

  const categories = [
    'Electronics', 'Furniture', 'Stationery', 'Office Supplies', 
    'IT Equipment', 'Hardware', 'Software', 'Services'
  ];

  const brands = [
    'Dell', 'HP', 'Samsung', 'Apple', 'Lenovo', 'IKEA', 'Local', 'Other'
  ];

  const statuses = [
    'Active', 'Inactive', 'Discontinued', 'Pending'
  ];

  const locations = [
    'Warehouse A', 'Warehouse B', 'Store Front', 'Office', 'Remote Location'
  ];

  const stockLevels = [
    'All Levels', 'In Stock', 'Low Stock', 'Out of Stock', 'Critical'
  ];

  const suppliers = [
    'Tech Solutions Ltd', 'Furniture World', 'Office Depot', 
    'Local Supplier', 'Online Vendor'
  ];

  const sortOptions = [
    'Name', 'SKU', 'Price', 'Stock', 'Category', 'Date Added', 'Last Updated'
  ];

  const handleFilterChange = (field: keyof SearchFilters, value: string | number) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = () => {
    // Implement search logic
  };

  const handleResetFilters = () => {
    setFilters({
      searchTerm: '',
      category: 'all',
      brand: 'all',
      status: 'all',
      location: 'all',
      stockLevel: 'all',
      priceMin: 0,
      priceMax: 100000,
      supplier: 'all',
      dateFrom: '',
      dateTo: '',
      sortBy: 'name',
      sortOrder: 'asc'
    });
  };

  const handleSaveSearch = () => {
    const searchName = prompt('Enter name for this search:');
    if (searchName) {
      const newSearch: SavedSearchEntry = {
        id: Date.now().toString(),
        name: searchName,
        filters: { ...filters } as Record<string, unknown>
      };
      setSavedSearches([...savedSearches, newSearch]);
    }
  };

  const handleLoadSavedSearch = (savedSearch: SavedSearchEntry) => {
    setFilters(prev => ({
      ...prev,
      ...(savedSearch.filters as Partial<SearchFilters>)
    }));
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🔍 Advanced Search & Filters</h1>
            <p className="text-gray-600 mt-2">Search and filter your inventory with advanced options</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button onClick={handleSearch} className="bg-blue-600 hover:bg-blue-700">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
            <Button onClick={handleResetFilters} variant="outline">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Search Panel */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Search & Filter Options</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Quick Search */}
              <div>
                <Label htmlFor="quick-search">Quick Search</Label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="quick-search"
                    placeholder="Search by SKU, Name, Description..."
                    value={filters.searchTerm}
                    onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Filters Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category.toLowerCase()}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="brand">Brand</Label>
                  <Select value={filters.brand} onValueChange={(value) => handleFilterChange('brand', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Brands" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Brands</SelectItem>
                      {brands.map((brand) => (
                        <SelectItem key={brand} value={brand.toLowerCase()}>
                          {brand}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status.toLowerCase()}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="location">Location</Label>
                  <Select value={filters.location} onValueChange={(value) => handleFilterChange('location', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      {locations.map((location) => (
                        <SelectItem key={location} value={location.toLowerCase()}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="stock-level">Stock Level</Label>
                  <Select value={filters.stockLevel} onValueChange={(value) => handleFilterChange('stockLevel', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Levels" />
                    </SelectTrigger>
                    <SelectContent>
                      {stockLevels.map((level) => (
                        <SelectItem key={level} value={level.toLowerCase().replace(' ', '-')}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="supplier">Supplier</Label>
                  <Select value={filters.supplier} onValueChange={(value) => handleFilterChange('supplier', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Suppliers" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Suppliers</SelectItem>
                      {suppliers.map((supplier) => (
                        <SelectItem key={supplier} value={supplier.toLowerCase().replace(' ', '-')}>
                          {supplier}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Price Range */}
              <div>
                <Label>Price Range</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div>
                    <Label htmlFor="price-min" className="text-sm">Min Price</Label>
                    <Input
                      id="price-min"
                      type="number"
                      value={filters.priceMin}
                      onChange={(e) => handleFilterChange('priceMin', parseFloat(e.target.value) || 0)}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="price-max" className="text-sm">Max Price</Label>
                    <Input
                      id="price-max"
                      type="number"
                      value={filters.priceMax}
                      onChange={(e) => handleFilterChange('priceMax', parseFloat(e.target.value) || 100000)}
                      placeholder="100000"
                    />
                  </div>
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Range: {formatCurrency(filters.priceMin)} to {formatCurrency(filters.priceMax)}
                </div>
              </div>

              {/* Date Range */}
              <div>
                <Label>Date Added</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div>
                    <Label htmlFor="date-from" className="text-sm">From</Label>
                    <Input
                      id="date-from"
                      type="date"
                      value={filters.dateFrom}
                      onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="date-to" className="text-sm">To</Label>
                    <Input
                      id="date-to"
                      type="date"
                      value={filters.dateTo}
                      onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Sort Options */}
              <div>
                <Label>Sort Options</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div>
                    <Label htmlFor="sort-by" className="text-sm">Sort By</Label>
                    <Select value={filters.sortBy} onValueChange={(value) => handleFilterChange('sortBy', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {sortOptions.map((option) => (
                          <SelectItem key={option} value={option.toLowerCase().replace(' ', '-')}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="sort-order" className="text-sm">Order</Label>
                    <Select value={filters.sortOrder} onValueChange={(value) => handleFilterChange('sortOrder', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asc">Ascending</SelectItem>
                        <SelectItem value="desc">Descending</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t">
                <Button onClick={handleResetFilters} variant="outline">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset Filters
                </Button>
                <div className="flex items-center space-x-2">
                  <Button onClick={handleSaveSearch} variant="outline">
                    <Save className="h-4 w-4 mr-2" />
                    Save Search
                  </Button>
                  <Button onClick={handleSearch} className="bg-blue-600 hover:bg-blue-700">
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Saved Searches Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Saved Searches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {savedSearches.map((search) => (
                  <div key={search.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                    <div>
                      <h4 className="font-medium text-sm">{search.name}</h4>
                      <p className="text-xs text-gray-600">
                        {Object.keys(search.filters).length} filters
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleLoadSavedSearch(search)}
                    >
                      Load
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Filter Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Filter Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Search Term:</span>
                  <span className="font-medium">{filters.searchTerm || 'None'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium capitalize">{filters.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Brand:</span>
                  <span className="font-medium capitalize">{filters.brand}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className="font-medium capitalize">{filters.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Stock Level:</span>
                  <span className="font-medium capitalize">{filters.stockLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price Range:</span>
                  <span className="font-medium">
                    {formatCurrency(filters.priceMin)} - {formatCurrency(filters.priceMax)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sort By:</span>
                  <span className="font-medium capitalize">{filters.sortBy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Order:</span>
                  <span className="font-medium capitalize">{filters.sortOrder}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    setFilters(prev => ({ ...prev, stockLevel: 'low' }));
                  }}
                >
                  <Package className="h-4 w-4 mr-2" />
                  Low Stock Items
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    setFilters(prev => ({ ...prev, stockLevel: 'out' }));
                  }}
                >
                  <X className="h-4 w-4 mr-2" />
                  Out of Stock
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    setFilters(prev => ({ ...prev, priceMin: 50000 }));
                  }}
                >
                  <DollarSign className="h-4 w-4 mr-2" />
                  High Value Items
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => {
                    setFilters(prev => ({ ...prev, category: 'electronics' }));
                  }}
                >
                  <Tag className="h-4 w-4 mr-2" />
                  Electronics Only
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
