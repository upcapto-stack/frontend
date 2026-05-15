'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import BackButton from '@/components/ui/back-button';
import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth';
import { financialMfeApiUrl } from '@/lib/financial-mfe-base-path';
import VendorForm from '@/features/vendor/components/VendorForm';
import { 
  Search,
  Plus,
  Eye,
  Edit,
  Building2,
  Phone,
  Mail,
  MapPin,
  Star,
  DollarSign,
  CheckCircle,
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

type VendorApiRow = Record<string, unknown>;

const VENDOR_LIST_ENDPOINTS = ['/api/financial/vendors', '/api/v1/vendors'];

function toINR(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return '₹0';
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  return `₹${amount.toLocaleString('en-IN')}`;
}

function extractArrayPayload(data: unknown): VendorApiRow[] {
  if (Array.isArray(data)) return data as VendorApiRow[];
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(obj.data)) return obj.data as VendorApiRow[];
    if (obj.data && typeof obj.data === 'object') {
      const nested = obj.data as Record<string, unknown>;
      if (Array.isArray(nested.items)) return nested.items as VendorApiRow[];
      if (Array.isArray(nested.rows)) return nested.rows as VendorApiRow[];
      if (Array.isArray(nested.vendors)) return nested.vendors as VendorApiRow[];
    }
    if (Array.isArray(obj.items)) return obj.items as VendorApiRow[];
    if (Array.isArray(obj.rows)) return obj.rows as VendorApiRow[];
    if (Array.isArray(obj.vendors)) return obj.vendors as VendorApiRow[];
  }
  return [];
}

function mapVendorRow(row: VendorApiRow, index: number): Vendor {
  const name =
    String(row.name ?? row.companyName ?? row.vendorName ?? `Vendor ${index + 1}`).trim();
  const totalAmountRaw =
    Number(row.totalAmount ?? row.totalTransactionsAmount ?? row.totalSpent ?? row.total ?? 0) || 0;
  const statusRaw = String(row.status ?? row.isActive ?? 'active').toLowerCase();
  const status: Vendor['status'] =
    statusRaw === 'inactive' || statusRaw === 'false' || statusRaw === '0' ? 'inactive' : 'active';

  return {
    id: String(row.id ?? row._id ?? row.vendorId ?? `vendor-${index}`),
    name,
    contactPerson: String(row.contactPerson ?? row.contactName ?? row.ownerName ?? '-'),
    email: String(row.email ?? row.contactEmail ?? '-'),
    phone: String(row.phone ?? row.contactPhone ?? '-'),
    address: String(row.address ?? row.city ?? row.location ?? '-'),
    category: String(row.category ?? row.vendorType ?? row.type ?? 'General'),
    rating: Number(row.rating ?? row.avgRating ?? 0) || 0,
    totalTransactions: toINR(totalAmountRaw),
    lastTransaction: String(row.lastTransaction ?? row.lastTransactionDate ?? row.updatedAt ?? '-'),
    status,
    taxId: String(row.taxId ?? row.gstNumber ?? row.gstin ?? ''),
    paymentTerms: Number(row.paymentTerms ?? row.creditDays ?? 30) || 30,
  };
}

export default function VendorManagement() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('Active');
  const [selectedLocation, setSelectedLocation] = useState('All Cities');
  const [selectedRating, setSelectedRating] = useState('All Ratings');
  const [showAddVendor, setShowAddVendor] = useState(false);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(vendors.map((v) => v.category).filter(Boolean))).sort()],
    [vendors]
  );
  const locations = useMemo(
    () => ['All Cities', ...Array.from(new Set(vendors.map((v) => v.address).filter(Boolean))).sort()],
    [vendors]
  );
  const ratings = ['All Ratings', '5 Stars', '4+ Stars', '3+ Stars', '2+ Stars'];

  const stats = useMemo<VendorStats>(() => {
    const totalVendors = vendors.length;
    const activeVendors = vendors.filter((v) => v.status === 'active').length;
    const averageRating =
      totalVendors > 0 ? vendors.reduce((sum, v) => sum + (v.rating || 0), 0) / totalVendors : 0;
    const totalTransactionsAmount = vendors.reduce((sum, v) => {
      const cleaned = String(v.totalTransactions || '')
        .replace(/[₹,\sL]/g, '')
        .trim();
      const numeric = Number(cleaned);
      if (!Number.isFinite(numeric)) return sum;
      // If value already looked like L format in string, convert to absolute for aggregate.
      return sum + (String(v.totalTransactions).includes('L') ? numeric * 100000 : numeric);
    }, 0);
    return {
      totalVendors,
      activeVendors,
      totalTransactions: toINR(totalTransactionsAmount),
      averageRating,
    };
  }, [vendors]);

  const loadVendors = useCallback(async () => {
      setLoading(true);
      setError(null);
      let lastError: string | null = null;

      for (const endpoint of VENDOR_LIST_ENDPOINTS) {
        try {
          const res = await fetchWithBrowserAuth(financialMfeApiUrl(endpoint), {
            method: 'GET',
            headers: { Accept: 'application/json' },
          });
          if (res.status === 404) continue;
          if (!res.ok) {
            const raw = await res.text().catch(() => '');
            throw new Error(raw || `HTTP ${res.status}`);
          }
          const body = (await res.json()) as unknown;
          const rows = extractArrayPayload(body).map(mapVendorRow);
          setVendors(rows);
          setLoading(false);
          return true;
        } catch (e) {
          lastError = e instanceof Error ? e.message : 'Failed to fetch vendors';
        }
      }

      setError(lastError || 'Unable to load vendors from API');
      setLoading(false);
      return false;
  }, []);

  useEffect(() => {
    void loadVendors();
  }, [loadVendors]);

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

  const handleCreateSuccess = async () => {
    setShowAddVendor(false);
    await loadVendors();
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

        {loading && (
          <div className="mb-4 text-sm text-gray-600 dark:text-gray-300">Loading vendors...</div>
        )}
        {error && (
          <div className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
            {error}
          </div>
        )}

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
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Create Vendor</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <VendorForm
                  existingVendorNames={vendors.map((v) => v.name)}
                  onCancel={() => setShowAddVendor(false)}
                  onSuccess={handleCreateSuccess}
                />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}