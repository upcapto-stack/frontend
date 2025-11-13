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
  )
}