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
          </div>
        </div>
      </div>

      {/* Suppliers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSuppliers.map((supplier) => (
          <Card key={supplier.id} className="bg-white shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{supplier.name}</CardTitle>
                {getStatusBadge(supplier.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Contact: {supplier.contactPerson}</p>
                  <p className="text-sm text-gray-600">{supplier.email}</p>
                  <p className="text-sm text-gray-600">{supplier.phone}</p>
                </div>
                <div className="flex items-center">
                  {getRatingStars(supplier.rating)}
                  <span className="ml-2 text-sm text-gray-600">({supplier.rating})</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t">
                  <Button variant="ghost" size="sm" onClick={() => handleViewSupplier(supplier.id)}>
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleEditSupplier(supplier.id)}>
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDeleteSupplier(supplier.id)}>
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}