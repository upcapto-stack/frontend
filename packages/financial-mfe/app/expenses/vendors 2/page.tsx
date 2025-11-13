'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import BackButton from '@/components/ui/back-button';
import { 
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  BarChart3,
  MessageSquare,
  X,
  Building2,
  Phone,
  Mail,
  MapPin,
  Star,
  Calendar,
  DollarSign,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  User
} from 'lucide-react';

interface Vendor {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  rating: number;
  totalTransactions: string;
  lastTransaction: string;
  status: 'active' | 'inactive';
  taxId?: string;
  paymentTerms: number;
}

interface VendorStats {
  totalVendors: number;
  activeVendors: number;
  totalTransactions: string;
  averageRating: number;
}

export default function VendorManagement() {
  const [stats] = useState<VendorStats>({
    totalVendors: 45,
    activeVendors: 38,
    totalTransactions: '₹5.2L',
    averageRating: 4.2
  });

  const [vendors] = useState<Vendor[]>([
    {
      id: '1',
      name: 'ABC Office Supplies Pvt Ltd',
      contactPerson: 'Rajesh Kumar',
      email: 'contact@abcoffice.com',
      phone: '+91-9876543210',
      address: 'Mumbai, Maharashtra',
      category: 'Office Supplies, Stationery',
      rating: 4.5,
      totalTransactions: '₹1,25,000',
      lastTransaction: '2024-01-10',
      status: 'active',
      taxId: 'GST123456789',
      paymentTerms: 30
    },
    {
      id: '2',
      name: 'XYZ Equipment Company',
      contactPerson: 'Priya Sharma',
      email: 'sales@xyzequipment.com',
      phone: '+91-9876543211',
      address: 'Delhi, NCR',
      category: 'IT Equipment, Hardware',
      rating: 4.2,
      totalTransactions: '₹85,000',
      lastTransaction: '2024-01-08',
      status: 'active',
      taxId: 'GST987654321',
      paymentTerms: 15
    },
    {
      id: '3',
      name: 'Quick Travel Services',
      contactPerson: 'Amit Singh',
      email: 'bookings@quicktravel.com',
      phone: '+91-9876543212',
      address: 'Bangalore, Karnataka',
      category: 'Travel, Transportation',
      rating: 4.8,
      totalTransactions: '₹45,000',
      lastTransaction: '2024-01-12',
      status: 'active',
      taxId: 'GST456789123',
      paymentTerms: 7
    },
    {
      id: '4',
      name: 'Tech Solutions Inc',
      contactPerson: 'Suresh Patel',
      email: 'info@techsolutions.com',
      phone: '+91-9876543213',
      address: 'Pune, Maharashtra',
      category: 'Software, IT Services',
      rating: 4.0,
      totalTransactions: '₹2,50,000',
      lastTransaction: '2024-01-05',
      status: 'inactive',
      taxId: 'GST789123456',
      paymentTerms: 45
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('Active');
  const [selectedLocation, setSelectedLocation] = useState('All Cities');
  const [selectedRating, setSelectedRating] = useState('All Ratings');
  const [showAddVendor, setShowAddVendor] = useState(false);
  const [newVendor, setNewVendor] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    category: '',
    taxId: '',
    paymentTerms: 30
  });

  const categories = ['All', 'Office Supplies', 'IT Equipment', 'Travel', 'Software', 'Marketing', 'Maintenance'];
  const locations = ['All Cities', 'Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Chennai', 'Hyderabad'];
  const ratings = ['All Ratings', '5 Stars', '4+ Stars', '3+ Stars', '2+ Stars'];

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || vendor.category.includes(selectedCategory);
    const matchesStatus = selectedStatus === 'Active' ? vendor.status === 'active' : vendor.status === 'inactive';
    const matchesLocation = selectedLocation === 'All Cities' || vendor.address.includes(selectedLocation);
    const matchesRating = selectedRating === 'All Ratings' || 
                         (selectedRating === '5 Stars' && vendor.rating >= 5) ||
                         (selectedRating === '4+ Stars' && vendor.rating >= 4) ||
                         (selectedRating === '3+ Stars' && vendor.rating >= 3) ||
                         (selectedRating === '2+ Stars' && vendor.rating >= 2);

    return matchesSearch && matchesCategory && matchesStatus && matchesLocation && matchesRating;
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-3 w-3 sm:h-4 sm:w-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current dark:text-yellow-500' : 'text-gray-300 dark:text-gray-600'
        }`}
      />
    ));
  };

  const handleAddVendor = () => {
    console.log('Adding new vendor:', newVendor);
    setShowAddVendor(false);
    setNewVendor({
      companyName: '',
      contactPerson: '',
      email: '',
      phone: '',
      address: '',
      category: '',
      taxId: '',
      paymentTerms: 30
    });
    alert('Vendor added successfully!');
  };

  const handleInputChange = (field: string, value: string) => {
    setNewVendor(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <BackButton href="/expenses" label="Back to Expenses" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2 sm:gap-3">
                  <Building2 className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-blue-600 dark:text-blue-400" />
                  Vendor Management
                </h1>
              </div>
            </div>
            <Button 
              onClick={() => setShowAddVendor(true)}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              <span className="text-sm sm:text-base">Add Vendor</span>
            </Button>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Manage vendors and supplier relationships
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Vendors</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalVendors}</p>
                </div>
                <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Active</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 dark:text-green-400">{stats.activeVendors}</p>
                </div>
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Transactions</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.totalTransactions}</p>
                </div>
                <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Avg Rating</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stats.averageRating.toFixed(1)}</p>
                </div>
                <Star className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-500 dark:text-yellow-400 fill-current" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg mb-4 sm:mb-6 md:mb-8">
          <CardHeader>
            <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search vendors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                {locations.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
              <select
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm sm:text-base"
              >
                {ratings.map(rating => (
                  <option key={rating} value={rating}>{rating}</option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Vendors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {filteredVendors.map((vendor) => (
            <Card key={vendor.id} className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg hover:shadow-md dark:hover:shadow-xl transition-shadow duration-200">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white mb-1">
                      {vendor.name}
                    </CardTitle>
                    <div className="flex items-center gap-1 mb-2">
                      {renderStars(vendor.rating)}
                      <span className="text-xs text-gray-600 dark:text-gray-400 ml-1">
                        ({vendor.rating.toFixed(1)})
                      </span>
                    </div>
                  </div>
                  <Badge className={vendor.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'}>
                    {vendor.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <User className="h-4 w-4" />
                    <span>{vendor.contactPerson}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{vendor.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Phone className="h-4 w-4" />
                    <span>{vendor.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <MapPin className="h-4 w-4" />
                    <span className="truncate">{vendor.address}</span>
                  </div>
                </div>
                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                    <span className="text-gray-600 dark:text-gray-400">Total Transactions:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{vendor.totalTransactions}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Payment Terms:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{vendor.paymentTerms} days</span>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                    <Eye className="h-4 w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">View</span>
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600">
                    <Edit className="h-4 w-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Edit</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add Vendor Modal */}
        {showAddVendor && (
          <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Add New Vendor</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAddVendor(false)}
                    className="h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Company Name</label>
                    <Input
                      value={newVendor.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Contact Person</label>
                    <Input
                      value={newVendor.contactPerson}
                      onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                      className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Email</label>
                    <Input
                      type="email"
                      value={newVendor.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Phone</label>
                    <Input
                      value={newVendor.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Address</label>
                    <Input
                      value={newVendor.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">Tax ID</label>
                    <Input
                      value={newVendor.taxId}
                      onChange={(e) => handleInputChange('taxId', e.target.value)}
                      className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAddVendor} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                    Add Vendor
                  </Button>
                  <Button onClick={() => setShowAddVendor(false)} variant="outline" className="flex-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}