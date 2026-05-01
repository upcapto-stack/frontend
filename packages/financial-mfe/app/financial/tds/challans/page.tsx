'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  FileText, 
  Upload, 
  Download, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Calculator,
  Receipt,
  BarChart3,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  RefreshCw,
  CreditCard,
  Calendar,
  Building
} from 'lucide-react';

interface Challan {
  id: string;
  challanNumber: string;
  date: string;
  amount: number;
  status: 'paid' | 'pending' | 'overdue' | 'draft';
  dueDate: string;
  paymentDate?: string;
  paymentMethod?: string;
  tdsEntries: number;
  sections: string[];
  financialYear: string;
  quarter: string;
  createdAt: string;
  createdBy: string;
}

interface ChallanStats {
  totalChallans: number;
  pendingChallans: number;
  dueThisWeek: number;
  overdueChallans: number;
  filedThisMonth: number;
}

interface TDSEntry {
  section: string;
  entries: number;
  grossAmount: number;
  tdsAmount: number;
  netAmount: number;
}

const ChallanManagement = () => {
  const [stats, setStats] = useState<ChallanStats>({
    totalChallans: 245,
    pendingChallans: 45,
    dueThisWeek: 12,
    overdueChallans: 8,
    filedThisMonth: 78
  });

  const [challans, setChallans] = useState<Challan[]>([
    {
      id: '1',
      challanNumber: 'CH-2024-001',
      date: '2024-01-15',
      amount: 125000,
      status: 'paid',
      dueDate: '2024-02-07',
      paymentDate: '2024-01-15',
      paymentMethod: 'Bank Transfer',
      tdsEntries: 25,
      sections: ['194C', '194J', '194I'],
      financialYear: '2024-25',
      quarter: 'Q3',
      createdAt: '2024-01-15',
      createdBy: 'Admin'
    },
    {
      id: '2',
      challanNumber: 'CH-2024-002',
      date: '2024-01-20',
      amount: 85000,
      status: 'pending',
      dueDate: '2024-02-12',
      tdsEntries: 18,
      sections: ['194C', '194A'],
      financialYear: '2024-25',
      quarter: 'Q3',
      createdAt: '2024-01-20',
      createdBy: 'Admin'
    },
    {
      id: '3',
      challanNumber: 'CH-2024-003',
      date: '2024-01-25',
      amount: 95000,
      status: 'overdue',
      dueDate: '2024-02-17',
      tdsEntries: 22,
      sections: ['194J', '194I', '194A'],
      financialYear: '2024-25',
      quarter: 'Q3',
      createdAt: '2024-01-25',
      createdBy: 'Admin'
    },
    {
      id: '4',
      challanNumber: 'CH-2024-004',
      date: '2024-01-30',
      amount: 115000,
      status: 'paid',
      dueDate: '2024-02-22',
      paymentDate: '2024-01-30',
      paymentMethod: 'Online Payment',
      tdsEntries: 28,
      sections: ['194C', '194J', '194I', '194A'],
      financialYear: '2024-25',
      quarter: 'Q3',
      createdAt: '2024-01-30',
      createdBy: 'Admin'
    },
    {
      id: '5',
      challanNumber: 'CH-2024-005',
      date: '2024-02-01',
      amount: 75000,
      status: 'pending',
      dueDate: '2024-02-24',
      tdsEntries: 15,
      sections: ['194C', '194J'],
      financialYear: '2024-25',
      quarter: 'Q3',
      createdAt: '2024-02-01',
      createdBy: 'Admin'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRangeFilter, setDateRangeFilter] = useState('all');
  const [amountFilter, setAmountFilter] = useState('all');
  const [quarterFilter, setQuarterFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'overdue': return <AlertTriangle className="h-4 w-4" />;
      case 'draft': return <FileText className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const filteredChallans = challans.filter(challan => {
    const matchesSearch = challan.challanNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         challan.sections.some(section => section.includes(searchTerm));
    const matchesStatus = statusFilter === 'all' || challan.status === statusFilter;
    const matchesDateRange = dateRangeFilter === 'all' || 
      (dateRangeFilter === 'thisMonth' && new Date(challan.date).getMonth() === new Date().getMonth()) ||
      (dateRangeFilter === 'lastMonth' && new Date(challan.date).getMonth() === new Date().getMonth() - 1);
    const matchesAmount = amountFilter === 'all' || 
      (amountFilter === '0-50000' && challan.amount <= 50000) ||
      (amountFilter === '50000-100000' && challan.amount > 50000 && challan.amount <= 100000) ||
      (amountFilter === '100000+' && challan.amount > 100000);
    const matchesQuarter = quarterFilter === 'all' || challan.quarter === quarterFilter;
    const matchesPayment = paymentFilter === 'all' || 
      (paymentFilter === 'paid' && challan.status === 'paid') ||
      (paymentFilter === 'pending' && challan.status === 'pending') ||
      (paymentFilter === 'overdue' && challan.status === 'overdue');
    
    return matchesSearch && matchesStatus && matchesDateRange && matchesAmount && matchesQuarter && matchesPayment;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">📋 TDS Challan Management Dashboard</h1>
            <p className="text-gray-600 mt-2">Comprehensive challan management and payment tracking</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>TDS Challan Management</CardTitle>
            <CardDescription>Comprehensive challan management and payment tracking</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Challan management content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default ChallanManagement;