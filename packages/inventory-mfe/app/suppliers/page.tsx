'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Building, 
  Search, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  Phone, 
  Mail, 
  MapPin,
  Download,
  RefreshCw,
  Filter,
  Star,
  TrendingUp,
  Package
} from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  taxId: string;
  paymentTerms: string;
  status: 'active' | 'inactive';
  rating: number;
  totalOrders: number;
  totalValue: number;
  lastOrderDate: string;
  createdAt: string;
}

export default function SuppliersManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: 'India',
    pincode: '',
    taxId: '',
    paymentTerms: 'Net 30',
    status: 'active'
  });

  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: '1',
      name: 'Tech Solutions Ltd',
      contactPerson: 'John Smith',
      email: 'john@techsolutions.com',
      phone: '+91 98765 43210',
      address: '123 Tech Park, Sector 5',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      pincode: '560001',
      taxId: 'GST123456789',
      paymentTerms: 'Net 30',
      status: 'active',
      rating: 4.5,
      totalOrders: 45,
      totalValue: 2500000,
      lastOrderDate: '2024-01-15',
      createdAt: '2023-06-01'
    },
    {
      id: '2',
      name: 'Furniture World',
      contactPerson: 'Sarah Johnson',
      email: 'sarah@furnitureworld.com',
      phone: '+91 98765 43211',
      address: '456 Furniture Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      pincode: '400001',
      taxId: 'GST987654321',
      paymentTerms: 'Net 15',
      status: 'active',
      rating: 4.2,
      totalOrders: 32,
      totalValue: 1800000,
      lastOrderDate: '2024-01-10',
      createdAt: '2023-07-15'
    },
    {
      id: '3',
      name: 'Office Depot',
      contactPerson: 'Mike Wilson',
      email: 'mike@officedepot.com',
      phone: '+91 98765 43212',
      address: '789 Office Plaza',
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      pincode: '110001',
      taxId: 'GST456789123',
      paymentTerms: 'Net 45',
      status: 'active',
      rating: 4.0,
      totalOrders: 28,
      totalValue: 1200000,
      lastOrderDate: '2024-01-08',
      createdAt: '2023-08-01'
    },
    {
      id: '4',
      name: 'Local Supplier',
      contactPerson: 'Raj Kumar',
      email: 'raj@localsupplier.com',
      phone: '+91 98765 43213',
      address: '321 Local Market',
      city: 'Chennai',
      state: 'Tamil Nadu',
      country: 'India',
      pincode: '600001',
      taxId: 'GST789123456',
      paymentTerms: 'Cash',
      status: 'inactive',
      rating: 3.5,
      totalOrders: 15,
      totalValue: 450000,
      lastOrderDate: '2023-12-20',
      createdAt: '2023-09-10'
    }
  ]);

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || supplier.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const handleAddSupplier = () => {
    if (newSupplier.name && newSupplier.contactPerson && newSupplier.email) {
      const supplier: Supplier = {
        id: Date.now().toString(),
        ...newSupplier,
        rating: 0,
        totalOrders: 0,
        totalValue: 0,
        lastOrderDate: '',
        createdAt: new Date().toISOString().split('T')[0]
      };
      
      setSuppliers([...suppliers, supplier]);
      setNewSupplier({
        name: '',
        contactPerson: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        country: 'India',
        pincode: '',
        taxId: '',
        paymentTerms: 'Net 30',
        status: 'active'
      });
      setShowAddForm(false);
    }
  };

  const handleEditSupplier = (supplierId: string) => {
    console.log('Edit supplier:', supplierId);
    // Implement edit logic
  };

  const handleDeleteSupplier = (supplierId: string) => {
    setSuppliers(suppliers.filter(s => s.id !== supplierId));
  };

  const handleViewSupplier = (supplierId: string) => {
    console.log('View supplier:', supplierId);
    // Implement view logic
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🏢 Supplier Management</h1>
            <p className="text-gray-600 mt-2">Manage your suppliers and vendor relationships</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search suppliers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Supplier
            </Button>
            'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Building, 
  Search, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  Phone, 
  Mail, 
  MapPin,
  Download,
  RefreshCw,
  Filter,
  Star,
  TrendingUp,
  Package
} from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  taxId: string;
  paymentTerms: string;
  status: 'active' | 'inactive';
  rating: number;
  totalOrders: number;
  totalValue: number;
  lastOrderDate: string;
  createdAt: string;
}

export default function SuppliersManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: 'India',
    pincode: '',
    taxId: '',
    paymentTerms: 'Net 30',
    status: 'active'
  });

  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: '1',
      name: 'Tech Solutions Ltd',
      contactPerson: 'John Smith',
      email: 'john@techsolutions.com',
      phone: '+91 98765 43210',
      address: '123 Tech Park, Sector 5',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      pincode: '560001',
      taxId: 'GST123456789',
      paymentTerms: 'Net 30',
      status: 'active',
      rating: 4.5,
      totalOrders: 45,
      totalValue: 2500000,
      lastOrderDate: '2024-01-15',
      createdAt: '2023-06-01'
    },
    {
      id: '2',
      name: 'Furniture World',
      contactPerson: 'Sarah Johnson',
      email: 'sarah@furnitureworld.com',
      phone: '+91 98765 43211',
      address: '456 Furniture Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      pincode: '400001',
      taxId: 'GST987654321',
      paymentTerms: 'Net 15',
      status: 'active',
      rating: 4.2,
      totalOrders: 32,
      totalValue: 1800000,
      lastOrderDate: '2024-01-10',
      createdAt: '2023-07-15'
    },
    {
      id: '3',
      name: 'Office Depot',
      contactPerson: 'Mike Wilson',
      email: 'mike@officedepot.com',
      phone: '+91 98765 43212',
      address: '789 Office Plaza',
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      pincode: '110001',
      taxId: 'GST456789123',
      paymentTerms: 'Net 45',
      status: 'active',
      rating: 4.0,
      totalOrders: 28,
      totalValue: 1200000,
      lastOrderDate: '2024-01-08',
      createdAt: '2023-08-01'
    },
    {
      id: '4',
      name: 'Local Supplier',
      contactPerson: 'Raj Kumar',
      email: 'raj@localsupplier.com',
      phone: '+91 98765 43213',
      address: '321 Local Market',
      city: 'Chennai',
      state: 'Tamil Nadu',
      country: 'India',
      pincode: '600001',
      taxId: 'GST789123456',
      paymentTerms: 'Cash',
      status: 'inactive',
      rating: 3.5,
      totalOrders: 15,
      totalValue: 450000,
      lastOrderDate: '2023-12-20',
      createdAt: '2023-09-10'
    }
  ]);

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || supplier.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const handleAddSupplier = () => {
    if (newSupplier.name && newSupplier.contactPerson && newSupplier.email) {
      const supplier: Supplier = {
        id: Date.now().toString(),
        ...newSupplier,
        rating: 0,
        totalOrders: 0,
        totalValue: 0,
        lastOrderDate: '',
        createdAt: new Date().toISOString().split('T')[0]
      };
      
      setSuppliers([...suppliers, supplier]);
      setNewSupplier({
        name: '',
        contactPerson: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        country: 'India',
        pincode: '',
        taxId: '',
        paymentTerms: 'Net 30',
        status: 'active'
      });
      setShowAddForm(false);
    }
  };

  const handleEditSupplier = (supplierId: string) => {
    console.log('Edit supplier:', supplierId);
    // Implement edit logic
  };

  const handleDeleteSupplier = (supplierId: string) => {
    setSuppliers(suppliers.filter(s => s.id !== supplierId));
  };

  const handleViewSupplier = (supplierId: string) => {
    console.log('View supplier:', supplierId);
    // Implement view logic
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
            <h1 className="text-3xl font-bold text-gray-900">🏢 Supplier Management</h1>
            <p className="text-gray-600 mt-2">Manage your suppliers and vendor relationships</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search suppliers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Supplier
            </Button>
            <Buttonvariant="outline" onClick={handleDownloadclassNameh4w4mr2Export}>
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
                <p className="text-sm font-medium text-gray-600">Total Suppliers</p>
                <p className="text-2xl font-bold text-gray-900">{suppliers.length}</p>
              </div>
              <Building className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Suppliers</p>
                <p className="text-2xl font-bold text-green-600">
                  {suppliers.filter(s => s.status === 'active').length}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-purple-600">
                  {suppliers.reduce((sum, s) => sum + s.totalOrders, 0)}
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
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-orange-600">
                  {formatCurrency(suppliers.reduce((sum, s) => sum + s.totalValue, 0))}
                </p>
              </div>
              <Building className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Suppliers List */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Suppliers</CardTitle>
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
              <div className="space-y-4">
                {filteredSuppliers.map((supplier) => (
                  <div key={supplier.id} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-medium text-gray-900">{supplier.name}</h3>
                          {getStatusBadge(supplier.status)}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <Building className="h-4 w-4" />
                            <span>{supplier.contactPerson}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Mail className="h-4 w-4" />
                            <span>{supplier.email}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="h-4 w-4" />
                            <span>{supplier.phone}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span>{supplier.city}, {supplier.state}</span>
                          </div>
                        </div>
                        <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Rating:</span>
                            <div className="flex items-center space-x-1">
                              {getRatingStars(supplier.rating)}
                              <span className="ml-1 text-gray-600">({supplier.rating})</span>
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Orders:</span>
                            <span className="font-medium ml-1">{supplier.totalOrders}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Value:</span>
                            <span className="font-medium ml-1">{formatCurrency(supplier.totalValue)}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Last Order:</span>
                            <span className="font-medium ml-1">{supplier.lastOrderDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewSupplier(supplier.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditSupplier(supplier.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteSupplier(supplier.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Supplier Form */}
        <div>
          {showAddForm && (
            <Card>
              <CardHeader>
                <CardTitle>Add New Supplier</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="supplier-name">Company Name *</Label>
                  <Input
                    id="supplier-name"
                    value={newSupplier.name}
                    onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})}
                    placeholder="Tech Solutions Ltd"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-person">Contact Person *</Label>
                  <Input
                    id="contact-person"
                    value={newSupplier.contactPerson}
                    onChange={(e) => setNewSupplier({...newSupplier, contactPerson: e.target.value})}
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newSupplier.email}
                    onChange={(e) => setNewSupplier({...newSupplier, email: e.target.value})}
                    placeholder="john@techsolutions.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newSupplier.phone}
                    onChange={(e) => setNewSupplier({...newSupplier, phone: e.target.value})}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={newSupplier.address}
                    onChange={(e) => setNewSupplier({...newSupplier, address: e.target.value})}
                    placeholder="123 Tech Park, Sector 5"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={newSupplier.city}
                      onChange={(e) => setNewSupplier({...newSupplier, city: e.target.value})}
                      placeholder="Bangalore"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={newSupplier.state}
                      onChange={(e) => setNewSupplier({...newSupplier, state: e.target.value})}
                      placeholder="Karnataka"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input
                      id="pincode"
                      value={newSupplier.pincode}
                      onChange={(e) => setNewSupplier({...newSupplier, pincode: e.target.value})}
                      placeholder="560001"
                    />
                  </div>
                  <div>
                    <Label htmlFor="tax-id">Tax ID</Label>
                    <Input
                      id="tax-id"
                      value={newSupplier.taxId}
                      onChange={(e) => setNewSupplier({...newSupplier, taxId: e.target.value})}
                      placeholder="GST123456789"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="payment-terms">Payment Terms</Label>
                  <Select 
                    value={newSupplier.paymentTerms} 
                    onValueChange={(value) => setNewSupplier({...newSupplier, paymentTerms: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash">Cash</SelectItem>
                      <SelectItem value="Net 15">Net 15</SelectItem>
                      <SelectItem value="Net 30">Net 30</SelectItem>
                      <SelectItem value="Net 45">Net 45</SelectItem>
                      <SelectItem value="Net 60">Net 60</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleAddSupplier}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Supplier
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

          {/* Supplier Statistics */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Supplier Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Suppliers:</span>
                <span className="font-medium">{suppliers.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Active Suppliers:</span>
                <span className="font-medium text-green-600">
                  {suppliers.filter(s => s.status === 'active').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Avg Rating:</span>
                <span className="font-medium">
                  {(suppliers.reduce((sum, s) => sum + s.rating, 0) / suppliers.length).toFixed(1)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Orders:</span>
                <span className="font-medium">
                  {suppliers.reduce((sum, s) => sum + s.totalOrders, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Value:</span>
                <span className="font-medium">
                  {formatCurrency(suppliers.reduce((sum, s) => sum + s.totalValue, 0))}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
            'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Building, 
  Search, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  Phone, 
  Mail, 
  MapPin,
  Download,
  RefreshCw,
  Filter,
  Star,
  TrendingUp,
  Package
} from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  taxId: string;
  paymentTerms: string;
  status: 'active' | 'inactive';
  rating: number;
  totalOrders: number;
  totalValue: number;
  lastOrderDate: string;
  createdAt: string;
}

export default function SuppliersManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: 'India',
    pincode: '',
    taxId: '',
    paymentTerms: 'Net 30',
    status: 'active'
  });

  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: '1',
      name: 'Tech Solutions Ltd',
      contactPerson: 'John Smith',
      email: 'john@techsolutions.com',
      phone: '+91 98765 43210',
      address: '123 Tech Park, Sector 5',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      pincode: '560001',
      taxId: 'GST123456789',
      paymentTerms: 'Net 30',
      status: 'active',
      rating: 4.5,
      totalOrders: 45,
      totalValue: 2500000,
      lastOrderDate: '2024-01-15',
      createdAt: '2023-06-01'
    },
    {
      id: '2',
      name: 'Furniture World',
      contactPerson: 'Sarah Johnson',
      email: 'sarah@furnitureworld.com',
      phone: '+91 98765 43211',
      address: '456 Furniture Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      pincode: '400001',
      taxId: 'GST987654321',
      paymentTerms: 'Net 15',
      status: 'active',
      rating: 4.2,
      totalOrders: 32,
      totalValue: 1800000,
      lastOrderDate: '2024-01-10',
      createdAt: '2023-07-15'
    },
    {
      id: '3',
      name: 'Office Depot',
      contactPerson: 'Mike Wilson',
      email: 'mike@officedepot.com',
      phone: '+91 98765 43212',
      address: '789 Office Plaza',
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      pincode: '110001',
      taxId: 'GST456789123',
      paymentTerms: 'Net 45',
      status: 'active',
      rating: 4.0,
      totalOrders: 28,
      totalValue: 1200000,
      lastOrderDate: '2024-01-08',
      createdAt: '2023-08-01'
    },
    {
      id: '4',
      name: 'Local Supplier',
      contactPerson: 'Raj Kumar',
      email: 'raj@localsupplier.com',
      phone: '+91 98765 43213',
      address: '321 Local Market',
      city: 'Chennai',
      state: 'Tamil Nadu',
      country: 'India',
      pincode: '600001',
      taxId: 'GST789123456',
      paymentTerms: 'Cash',
      status: 'inactive',
      rating: 3.5,
      totalOrders: 15,
      totalValue: 450000,
      lastOrderDate: '2023-12-20',
      createdAt: '2023-09-10'
    }
  ]);

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || supplier.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const handleAddSupplier = () => {
    if (newSupplier.name && newSupplier.contactPerson && newSupplier.email) {
      const supplier: Supplier = {
        id: Date.now().toString(),
        ...newSupplier,
        rating: 0,
        totalOrders: 0,
        totalValue: 0,
        lastOrderDate: '',
        createdAt: new Date().toISOString().split('T')[0]
      };
      
      setSuppliers([...suppliers, supplier]);
      setNewSupplier({
        name: '',
        contactPerson: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        country: 'India',
        pincode: '',
        taxId: '',
        paymentTerms: 'Net 30',
        status: 'active'
      });
      setShowAddForm(false);
    }
  };

  const handleEditSupplier = (supplierId: string) => {
    console.log('Edit supplier:', supplierId);
    // Implement edit logic
  };

  const handleDeleteSupplier = (supplierId: string) => {
    setSuppliers(suppliers.filter(s => s.id !== supplierId));
  };

  const handleViewSupplier = (supplierId: string) => {
    console.log('View supplier:', supplierId);
    // Implement view logic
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
            <h1 className="text-3xl font-bold text-gray-900">🏢 Supplier Management</h1>
            <p className="text-gray-600 mt-2">Manage your suppliers and vendor relationships</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search suppliers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Supplier
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Buttonvariant="outline" onClick={handleRefreshCwclassNameh4w4mr2Refresh}>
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
                <p className="text-sm font-medium text-gray-600">Total Suppliers</p>
                <p className="text-2xl font-bold text-gray-900">{suppliers.length}</p>
              </div>
              <Building className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Suppliers</p>
                <p className="text-2xl font-bold text-green-600">
                  {suppliers.filter(s => s.status === 'active').length}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-purple-600">
                  {suppliers.reduce((sum, s) => sum + s.totalOrders, 0)}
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
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-orange-600">
                  {formatCurrency(suppliers.reduce((sum, s) => sum + s.totalValue, 0))}
                </p>
              </div>
              <Building className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Suppliers List */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Suppliers</CardTitle>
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
              <div className="space-y-4">
                {filteredSuppliers.map((supplier) => (
                  <div key={supplier.id} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-medium text-gray-900">{supplier.name}</h3>
                          {getStatusBadge(supplier.status)}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <Building className="h-4 w-4" />
                            <span>{supplier.contactPerson}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Mail className="h-4 w-4" />
                            <span>{supplier.email}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="h-4 w-4" />
                            <span>{supplier.phone}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span>{supplier.city}, {supplier.state}</span>
                          </div>
                        </div>
                        <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Rating:</span>
                            <div className="flex items-center space-x-1">
                              {getRatingStars(supplier.rating)}
                              <span className="ml-1 text-gray-600">({supplier.rating})</span>
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Orders:</span>
                            <span className="font-medium ml-1">{supplier.totalOrders}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Value:</span>
                            <span className="font-medium ml-1">{formatCurrency(supplier.totalValue)}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Last Order:</span>
                            <span className="font-medium ml-1">{supplier.lastOrderDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewSupplier(supplier.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditSupplier(supplier.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteSupplier(supplier.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Supplier Form */}
        <div>
          {showAddForm && (
            <Card>
              <CardHeader>
                <CardTitle>Add New Supplier</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="supplier-name">Company Name *</Label>
                  <Input
                    id="supplier-name"
                    value={newSupplier.name}
                    onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})}
                    placeholder="Tech Solutions Ltd"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-person">Contact Person *</Label>
                  <Input
                    id="contact-person"
                    value={newSupplier.contactPerson}
                    onChange={(e) => setNewSupplier({...newSupplier, contactPerson: e.target.value})}
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newSupplier.email}
                    onChange={(e) => setNewSupplier({...newSupplier, email: e.target.value})}
                    placeholder="john@techsolutions.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newSupplier.phone}
                    onChange={(e) => setNewSupplier({...newSupplier, phone: e.target.value})}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={newSupplier.address}
                    onChange={(e) => setNewSupplier({...newSupplier, address: e.target.value})}
                    placeholder="123 Tech Park, Sector 5"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={newSupplier.city}
                      onChange={(e) => setNewSupplier({...newSupplier, city: e.target.value})}
                      placeholder="Bangalore"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={newSupplier.state}
                      onChange={(e) => setNewSupplier({...newSupplier, state: e.target.value})}
                      placeholder="Karnataka"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input
                      id="pincode"
                      value={newSupplier.pincode}
                      onChange={(e) => setNewSupplier({...newSupplier, pincode: e.target.value})}
                      placeholder="560001"
                    />
                  </div>
                  <div>
                    <Label htmlFor="tax-id">Tax ID</Label>
                    <Input
                      id="tax-id"
                      value={newSupplier.taxId}
                      onChange={(e) => setNewSupplier({...newSupplier, taxId: e.target.value})}
                      placeholder="GST123456789"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="payment-terms">Payment Terms</Label>
                  <Select 
                    value={newSupplier.paymentTerms} 
                    onValueChange={(value) => setNewSupplier({...newSupplier, paymentTerms: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash">Cash</SelectItem>
                      <SelectItem value="Net 15">Net 15</SelectItem>
                      <SelectItem value="Net 30">Net 30</SelectItem>
                      <SelectItem value="Net 45">Net 45</SelectItem>
                      <SelectItem value="Net 60">Net 60</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleAddSupplier}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Supplier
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

          {/* Supplier Statistics */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Supplier Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Suppliers:</span>
                <span className="font-medium">{suppliers.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Active Suppliers:</span>
                <span className="font-medium text-green-600">
                  {suppliers.filter(s => s.status === 'active').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Avg Rating:</span>
                <span className="font-medium">
                  {(suppliers.reduce((sum, s) => sum + s.rating, 0) / suppliers.length).toFixed(1)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Orders:</span>
                <span className="font-medium">
                  {suppliers.reduce((sum, s) => sum + s.totalOrders, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Value:</span>
                <span className="font-medium">
                  {formatCurrency(suppliers.reduce((sum, s) => sum + s.totalValue, 0))}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Suppliers</p>
                <p className="text-2xl font-bold text-gray-900">{suppliers.length}</p>
              </div>
              <Building className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Suppliers</p>
                <p className="text-2xl font-bold text-green-600">
                  {suppliers.filter(s => s.status === 'active').length}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-purple-600">
                  {suppliers.reduce((sum, s) => sum + s.totalOrders, 0)}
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
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-orange-600">
                  {formatCurrency(suppliers.reduce((sum, s) => sum + s.totalValue, 0))}
                </p>
              </div>
              <Building className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Suppliers List */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Suppliers</CardTitle>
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
                  'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Building, 
  Search, 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  Phone, 
  Mail, 
  MapPin,
  Download,
  RefreshCw,
  Filter,
  Star,
  TrendingUp,
  Package
} from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  taxId: string;
  paymentTerms: string;
  status: 'active' | 'inactive';
  rating: number;
  totalOrders: number;
  totalValue: number;
  lastOrderDate: string;
  createdAt: string;
}

export default function SuppliersManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: 'India',
    pincode: '',
    taxId: '',
    paymentTerms: 'Net 30',
    status: 'active'
  });

  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: '1',
      name: 'Tech Solutions Ltd',
      contactPerson: 'John Smith',
      email: 'john@techsolutions.com',
      phone: '+91 98765 43210',
      address: '123 Tech Park, Sector 5',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      pincode: '560001',
      taxId: 'GST123456789',
      paymentTerms: 'Net 30',
      status: 'active',
      rating: 4.5,
      totalOrders: 45,
      totalValue: 2500000,
      lastOrderDate: '2024-01-15',
      createdAt: '2023-06-01'
    },
    {
      id: '2',
      name: 'Furniture World',
      contactPerson: 'Sarah Johnson',
      email: 'sarah@furnitureworld.com',
      phone: '+91 98765 43211',
      address: '456 Furniture Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      pincode: '400001',
      taxId: 'GST987654321',
      paymentTerms: 'Net 15',
      status: 'active',
      rating: 4.2,
      totalOrders: 32,
      totalValue: 1800000,
      lastOrderDate: '2024-01-10',
      createdAt: '2023-07-15'
    },
    {
      id: '3',
      name: 'Office Depot',
      contactPerson: 'Mike Wilson',
      email: 'mike@officedepot.com',
      phone: '+91 98765 43212',
      address: '789 Office Plaza',
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      pincode: '110001',
      taxId: 'GST456789123',
      paymentTerms: 'Net 45',
      status: 'active',
      rating: 4.0,
      totalOrders: 28,
      totalValue: 1200000,
      lastOrderDate: '2024-01-08',
      createdAt: '2023-08-01'
    },
    {
      id: '4',
      name: 'Local Supplier',
      contactPerson: 'Raj Kumar',
      email: 'raj@localsupplier.com',
      phone: '+91 98765 43213',
      address: '321 Local Market',
      city: 'Chennai',
      state: 'Tamil Nadu',
      country: 'India',
      pincode: '600001',
      taxId: 'GST789123456',
      paymentTerms: 'Cash',
      status: 'inactive',
      rating: 3.5,
      totalOrders: 15,
      totalValue: 450000,
      lastOrderDate: '2023-12-20',
      createdAt: '2023-09-10'
    }
  ]);

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         supplier.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || supplier.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">🟢 Active</Badge>
      : <Badge className="bg-gray-100 text-gray-800">⚪ Inactive</Badge>;
  };

  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const handleAddSupplier = () => {
    if (newSupplier.name && newSupplier.contactPerson && newSupplier.email) {
      const supplier: Supplier = {
        id: Date.now().toString(),
        ...newSupplier,
        rating: 0,
        totalOrders: 0,
        totalValue: 0,
        lastOrderDate: '',
        createdAt: new Date().toISOString().split('T')[0]
      };
      
      setSuppliers([...suppliers, supplier]);
      setNewSupplier({
        name: '',
        contactPerson: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        country: 'India',
        pincode: '',
        taxId: '',
        paymentTerms: 'Net 30',
        status: 'active'
      });
      setShowAddForm(false);
    }
  };

  const handleEditSupplier = (supplierId: string) => {
    console.log('Edit supplier:', supplierId);
    // Implement edit logic
  };

  const handleDeleteSupplier = (supplierId: string) => {
    setSuppliers(suppliers.filter(s => s.id !== supplierId));
  };

  const handleViewSupplier = (supplierId: string) => {
    console.log('View supplier:', supplierId);
    // Implement view logic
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
            <h1 className="text-3xl font-bold text-gray-900">🏢 Supplier Management</h1>
            <p className="text-gray-600 mt-2">Manage your suppliers and vendor relationships</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search suppliers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            <Button onClick={() => setShowAddForm(true)} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Supplier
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
                <p className="text-sm font-medium text-gray-600">Total Suppliers</p>
                <p className="text-2xl font-bold text-gray-900">{suppliers.length}</p>
              </div>
              <Building className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Suppliers</p>
                <p className="text-2xl font-bold text-green-600">
                  {suppliers.filter(s => s.status === 'active').length}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-purple-600">
                  {suppliers.reduce((sum, s) => sum + s.totalOrders, 0)}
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
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-orange-600">
                  {formatCurrency(suppliers.reduce((sum, s) => sum + s.totalValue, 0))}
                </p>
              </div>
              <Building className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Suppliers List */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Suppliers</CardTitle>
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
                  <Buttonvariant="outline" size="sm" onClick={handleFilterclassNameh4w4mr2Filter}>
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredSuppliers.map((supplier) => (
                  <div key={supplier.id} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-medium text-gray-900">{supplier.name}</h3>
                          {getStatusBadge(supplier.status)}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <Building className="h-4 w-4" />
                            <span>{supplier.contactPerson}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Mail className="h-4 w-4" />
                            <span>{supplier.email}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="h-4 w-4" />
                            <span>{supplier.phone}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span>{supplier.city}, {supplier.state}</span>
                          </div>
                        </div>
                        <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Rating:</span>
                            <div className="flex items-center space-x-1">
                              {getRatingStars(supplier.rating)}
                              <span className="ml-1 text-gray-600">({supplier.rating})</span>
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Orders:</span>
                            <span className="font-medium ml-1">{supplier.totalOrders}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Value:</span>
                            <span className="font-medium ml-1">{formatCurrency(supplier.totalValue)}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Last Order:</span>
                            <span className="font-medium ml-1">{supplier.lastOrderDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewSupplier(supplier.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditSupplier(supplier.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteSupplier(supplier.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Supplier Form */}
        <div>
          {showAddForm && (
            <Card>
              <CardHeader>
                <CardTitle>Add New Supplier</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="supplier-name">Company Name *</Label>
                  <Input
                    id="supplier-name"
                    value={newSupplier.name}
                    onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})}
                    placeholder="Tech Solutions Ltd"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-person">Contact Person *</Label>
                  <Input
                    id="contact-person"
                    value={newSupplier.contactPerson}
                    onChange={(e) => setNewSupplier({...newSupplier, contactPerson: e.target.value})}
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newSupplier.email}
                    onChange={(e) => setNewSupplier({...newSupplier, email: e.target.value})}
                    placeholder="john@techsolutions.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newSupplier.phone}
                    onChange={(e) => setNewSupplier({...newSupplier, phone: e.target.value})}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={newSupplier.address}
                    onChange={(e) => setNewSupplier({...newSupplier, address: e.target.value})}
                    placeholder="123 Tech Park, Sector 5"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={newSupplier.city}
                      onChange={(e) => setNewSupplier({...newSupplier, city: e.target.value})}
                      placeholder="Bangalore"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={newSupplier.state}
                      onChange={(e) => setNewSupplier({...newSupplier, state: e.target.value})}
                      placeholder="Karnataka"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input
                      id="pincode"
                      value={newSupplier.pincode}
                      onChange={(e) => setNewSupplier({...newSupplier, pincode: e.target.value})}
                      placeholder="560001"
                    />
                  </div>
                  <div>
                    <Label htmlFor="tax-id">Tax ID</Label>
                    <Input
                      id="tax-id"
                      value={newSupplier.taxId}
                      onChange={(e) => setNewSupplier({...newSupplier, taxId: e.target.value})}
                      placeholder="GST123456789"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="payment-terms">Payment Terms</Label>
                  <Select 
                    value={newSupplier.paymentTerms} 
                    onValueChange={(value) => setNewSupplier({...newSupplier, paymentTerms: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash">Cash</SelectItem>
                      <SelectItem value="Net 15">Net 15</SelectItem>
                      <SelectItem value="Net 30">Net 30</SelectItem>
                      <SelectItem value="Net 45">Net 45</SelectItem>
                      <SelectItem value="Net 60">Net 60</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleAddSupplier}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Supplier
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

          {/* Supplier Statistics */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Supplier Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Suppliers:</span>
                <span className="font-medium">{suppliers.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Active Suppliers:</span>
                <span className="font-medium text-green-600">
                  {suppliers.filter(s => s.status === 'active').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Avg Rating:</span>
                <span className="font-medium">
                  {(suppliers.reduce((sum, s) => sum + s.rating, 0) / suppliers.length).toFixed(1)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Orders:</span>
                <span className="font-medium">
                  {suppliers.reduce((sum, s) => sum + s.totalOrders, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Value:</span>
                <span className="font-medium">
                  {formatCurrency(suppliers.reduce((sum, s) => sum + s.totalValue, 0))}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredSuppliers.map((supplier) => (
                  <div key={supplier.id} className="border rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-medium text-gray-900">{supplier.name}</h3>
                          {getStatusBadge(supplier.status)}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-2">
                            <Building className="h-4 w-4" />
                            <span>{supplier.contactPerson}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Mail className="h-4 w-4" />
                            <span>{supplier.email}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Phone className="h-4 w-4" />
                            <span>{supplier.phone}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4" />
                            <span>{supplier.city}, {supplier.state}</span>
                          </div>
                        </div>
                        <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Rating:</span>
                            <div className="flex items-center space-x-1">
                              {getRatingStars(supplier.rating)}
                              <span className="ml-1 text-gray-600">({supplier.rating})</span>
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-600">Orders:</span>
                            <span className="font-medium ml-1">{supplier.totalOrders}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Value:</span>
                            <span className="font-medium ml-1">{formatCurrency(supplier.totalValue)}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Last Order:</span>
                            <span className="font-medium ml-1">{supplier.lastOrderDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewSupplier(supplier.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditSupplier(supplier.id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteSupplier(supplier.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Supplier Form */}
        <div>
          {showAddForm && (
            <Card>
              <CardHeader>
                <CardTitle>Add New Supplier</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="supplier-name">Company Name *</Label>
                  <Input
                    id="supplier-name"
                    value={newSupplier.name}
                    onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})}
                    placeholder="Tech Solutions Ltd"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-person">Contact Person *</Label>
                  <Input
                    id="contact-person"
                    value={newSupplier.contactPerson}
                    onChange={(e) => setNewSupplier({...newSupplier, contactPerson: e.target.value})}
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newSupplier.email}
                    onChange={(e) => setNewSupplier({...newSupplier, email: e.target.value})}
                    placeholder="john@techsolutions.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newSupplier.phone}
                    onChange={(e) => setNewSupplier({...newSupplier, phone: e.target.value})}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Textarea
                    id="address"
                    value={newSupplier.address}
                    onChange={(e) => setNewSupplier({...newSupplier, address: e.target.value})}
                    placeholder="123 Tech Park, Sector 5"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={newSupplier.city}
                      onChange={(e) => setNewSupplier({...newSupplier, city: e.target.value})}
                      placeholder="Bangalore"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={newSupplier.state}
                      onChange={(e) => setNewSupplier({...newSupplier, state: e.target.value})}
                      placeholder="Karnataka"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pincode">Pincode</Label>
                    <Input
                      id="pincode"
                      value={newSupplier.pincode}
                      onChange={(e) => setNewSupplier({...newSupplier, pincode: e.target.value})}
                      placeholder="560001"
                    />
                  </div>
                  <div>
                    <Label htmlFor="tax-id">Tax ID</Label>
                    <Input
                      id="tax-id"
                      value={newSupplier.taxId}
                      onChange={(e) => setNewSupplier({...newSupplier, taxId: e.target.value})}
                      placeholder="GST123456789"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="payment-terms">Payment Terms</Label>
                  <Select 
                    value={newSupplier.paymentTerms} 
                    onValueChange={(value) => setNewSupplier({...newSupplier, paymentTerms: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cash">Cash</SelectItem>
                      <SelectItem value="Net 15">Net 15</SelectItem>
                      <SelectItem value="Net 30">Net 30</SelectItem>
                      <SelectItem value="Net 45">Net 45</SelectItem>
                      <SelectItem value="Net 60">Net 60</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    onClick={handleAddSupplier}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Supplier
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

          {/* Supplier Statistics */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Supplier Statistics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Suppliers:</span>
                <span className="font-medium">{suppliers.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Active Suppliers:</span>
                <span className="font-medium text-green-600">
                  {suppliers.filter(s => s.status === 'active').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Avg Rating:</span>
                <span className="font-medium">
                  {(suppliers.reduce((sum, s) => sum + s.rating, 0) / suppliers.length).toFixed(1)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Orders:</span>
                <span className="font-medium">
                  {suppliers.reduce((sum, s) => sum + s.totalOrders, 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Value:</span>
                <span className="font-medium">
                  {formatCurrency(suppliers.reduce((sum, s) => sum + s.totalValue, 0))}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}