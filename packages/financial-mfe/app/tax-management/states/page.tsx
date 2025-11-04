'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  Filter,
  Download,
  Upload,
  MoreHorizontal,
  MapPin,
  Building,
  Users,
  TrendingUp
} from 'lucide-react';

interface State {
  id: string;
  stateCode: string;
  stateName: string;
  fullName: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
  country: string;
  gstStateCode: string;
  isUnionTerritory: boolean;
  specialCategory: boolean;
  capital: string;
  language: string[];
  applicableFrom: string;
  isActive: boolean;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

const StatesPage = () => {
  const [states, setStates] = useState<State[]>([]);
  const [filteredStates, setFilteredStates] = useState<State[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRegion, setFilterRegion] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  // Mock data
  useEffect(() => {
    const mockData: State[] = [
      {
        id: '1',
        stateCode: 'AP',
        stateName: 'Andhra Pradesh',
        fullName: 'State of Andhra Pradesh',
        region: 'South',
        country: 'India',
        gstStateCode: '37',
        isUnionTerritory: false,
        specialCategory: false,
        capital: 'Hyderabad',
        language: ['Telugu', 'English'],
        applicableFrom: '2024-01-01',
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '2',
        stateCode: 'AR',
        stateName: 'Arunachal Pradesh',
        fullName: 'State of Arunachal Pradesh',
        region: 'Northeast',
        country: 'India',
        gstStateCode: '12',
        isUnionTerritory: false,
        specialCategory: true,
        capital: 'Itanagar',
        language: ['English', 'Hindi'],
        applicableFrom: '2024-01-01',
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '3',
        stateCode: 'AS',
        stateName: 'Assam',
        fullName: 'State of Assam',
        region: 'Northeast',
        country: 'India',
        gstStateCode: '18',
        isUnionTerritory: false,
        specialCategory: false,
        capital: 'Dispur',
        language: ['Assamese', 'Bengali', 'English'],
        applicableFrom: '2024-01-01',
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '4',
        stateCode: 'BR',
        stateName: 'Bihar',
        fullName: 'State of Bihar',
        region: 'East',
        country: 'India',
        gstStateCode: '10',
        isUnionTerritory: false,
        specialCategory: false,
        capital: 'Patna',
        language: ['Hindi', 'Bhojpuri', 'English'],
        applicableFrom: '2024-01-01',
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '5',
        stateCode: 'CT',
        stateName: 'Chhattisgarh',
        fullName: 'State of Chhattisgarh',
        region: 'Central',
        country: 'India',
        gstStateCode: '22',
        isUnionTerritory: false,
        specialCategory: false,
        capital: 'Raipur',
        language: ['Hindi', 'Chhattisgarhi', 'English'],
        applicableFrom: '2024-01-01',
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '6',
        stateCode: 'GA',
        stateName: 'Goa',
        fullName: 'State of Goa',
        region: 'West',
        country: 'India',
        gstStateCode: '30',
        isUnionTerritory: false,
        specialCategory: false,
        capital: 'Panaji',
        language: ['Konkani', 'English', 'Hindi'],
        applicableFrom: '2024-01-01',
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '7',
        stateCode: 'DL',
        stateName: 'Delhi',
        fullName: 'National Capital Territory of Delhi',
        region: 'North',
        country: 'India',
        gstStateCode: '07',
        isUnionTerritory: true,
        specialCategory: false,
        capital: 'New Delhi',
        language: ['Hindi', 'English', 'Punjabi'],
        applicableFrom: '2024-01-01',
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      },
      {
        id: '8',
        stateCode: 'CH',
        stateName: 'Chandigarh',
        fullName: 'Union Territory of Chandigarh',
        region: 'North',
        country: 'India',
        gstStateCode: '04',
        isUnionTerritory: true,
        specialCategory: false,
        capital: 'Chandigarh',
        language: ['Punjabi', 'Hindi', 'English'],
        applicableFrom: '2024-01-01',
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-15'
      }
    ];

    setStates(mockData);
    setFilteredStates(mockData);
    setIsLoading(false);
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = states;

    if (searchTerm) {
      filtered = filtered.filter(state => 
        state.stateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        state.stateCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        state.capital.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterRegion !== 'all') {
      filtered = filtered.filter(state => state.region === filterRegion);
    }

    setFilteredStates(filtered);
  }, [searchTerm, filterRegion, states]);

  const getRegionColor = (region: string) => {
    switch (region) {
      case 'North': return 'bg-blue-100 text-blue-800';
      case 'South': return 'bg-green-100 text-green-800';
      case 'East': return 'bg-yellow-100 text-yellow-800';
      case 'West': return 'bg-purple-100 text-purple-800';
      case 'Central': return 'bg-orange-100 text-orange-800';
      case 'Northeast': return 'bg-pink-100 text-pink-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const totalStates = states.length;
  const activeStates = states.filter(state => state.isActive).length;
  const unionTerritories = states.filter(state => state.isUnionTerritory).length;

  const regions = [...new Set(states.map(state => state.region))];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">State Management</h1>
              <p className="text-gray-600 mt-2">Manage states, union territories, and regional tax configurations</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button className="gap-2" onClick={() => setShowAddForm(true)}>
                <Plus className="h-4 w-4" />
                Add State
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Total States</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{totalStates}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Active States</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeStates}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Union Territories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{unionTerritories}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">Regions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{regions.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Filters</CardTitle>
            <CardDescription>Filter states by region or search by name</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search states..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div>
                <select
                  value={filterRegion}
                  onChange={(e) => setFilterRegion(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Regions</option>
                  {regions.map((region) => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* States Table */}
        <Card>
          <CardHeader>
            <CardTitle>States & Union Territories</CardTitle>
            <CardDescription>Manage state and union territory configurations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">State Code</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">State Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">GST Code</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Region</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Capital</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Type</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStates.map((state) => (
                    <tr key={state.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <Badge variant="outline">{state.stateCode}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-gray-900">{state.stateName}</div>
                        <div className="text-sm text-gray-500">{state.fullName}</div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className="bg-blue-100 text-blue-800">{state.gstStateCode}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getRegionColor(state.region)}>{state.region}</Badge>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{state.capital}</td>
                      <td className="py-3 px-4">
                        {state.isUnionTerritory ? (
                          <Badge className="bg-purple-100 text-purple-800">UT</Badge>
                        ) : (
                          <Badge className="bg-green-100 text-green-800">State</Badge>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={getStatusColor(state.isActive)}>
                          {state.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" className="gap-1">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="gap-1">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="gap-1 text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StatesPage;