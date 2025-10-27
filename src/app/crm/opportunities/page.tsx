'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Target, 
  Plus, 
  Search, 
  Filter,
  Calendar,
  DollarSign,
  TrendingUp,
  User,
  Building,
  Phone,
  Mail,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';

export default function CRMOpportunities() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStage, setFilterStage] = useState('all');
  const [filterSource, setFilterSource] = useState('all');

  const opportunities = [
    {
      id: 1,
      title: 'Enterprise Software License',
      company: 'TechCorp Solutions',
      contact: 'John Smith',
      value: 150000,
      stage: 'proposal',
      source: 'website',
      probability: 75,
      expectedClose: '2024-02-15',
      owner: 'Sarah Johnson',
      lastActivity: '2024-01-15',
      status: 'active'
    },
    {
      id: 2,
      title: 'Cloud Migration Project',
      company: 'Global Industries',
      contact: 'Emily Davis',
      value: 250000,
      stage: 'negotiation',
      source: 'referral',
      probability: 60,
      expectedClose: '2024-03-01',
      owner: 'Mike Chen',
      lastActivity: '2024-01-14',
      status: 'active'
    },
    {
      id: 3,
      title: 'IT Infrastructure Upgrade',
      company: 'StartupXYZ',
      contact: 'David Wilson',
      value: 80000,
      stage: 'qualification',
      source: 'cold_call',
      probability: 40,
      expectedClose: '2024-02-28',
      owner: 'Lisa Brown',
      lastActivity: '2024-01-12',
      status: 'active'
    },
    {
      id: 4,
      title: 'Security Audit Services',
      company: 'Finance Corp',
      contact: 'Sarah Miller',
      value: 120000,
      stage: 'closed_won',
      source: 'website',
      probability: 100,
      expectedClose: '2024-01-10',
      owner: 'Tom Anderson',
      lastActivity: '2024-01-10',
      status: 'won'
    },
    {
      id: 5,
      title: 'Digital Transformation',
      company: 'Manufacturing Ltd',
      contact: 'Robert Taylor',
      value: 300000,
      stage: 'closed_lost',
      source: 'referral',
      probability: 0,
      expectedClose: '2024-01-05',
      owner: 'Sarah Johnson',
      lastActivity: '2024-01-05',
      status: 'lost'
    }
  ];

  const filteredOpportunities = opportunities.filter(opportunity => {
    const matchesSearch = opportunity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opportunity.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         opportunity.contact.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = filterStage === 'all' || opportunity.stage === filterStage;
    const matchesSource = filterSource === 'all' || opportunity.source === filterSource;
    return matchesSearch && matchesStage && matchesSource;
  });

  const getStageBadge = (stage: string) => {
    switch (stage) {
      case 'qualification':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Qualification</Badge>;
      case 'proposal':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Proposal</Badge>;
      case 'negotiation':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Negotiation</Badge>;
      case 'closed_won':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Closed Won</Badge>;
      case 'closed_lost':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Closed Lost</Badge>;
      default:
        return <Badge variant="outline">{stage}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'won':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'lost':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'active':
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Opportunities', value: '24', color: 'text-blue-600' },
    { title: 'Active Pipeline', value: '₹6,80,000', color: 'text-green-600' },
    { title: 'Won This Month', value: '3', color: 'text-purple-600' },
    { title: 'Win Rate', value: '65%', color: 'text-orange-600' }
  ];

  const stages = ['all', 'qualification', 'proposal', 'negotiation', 'closed_won', 'closed_lost'];
  const sources = ['all', 'website', 'referral', 'cold_call', 'email', 'social_media'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Sales Opportunities</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track and manage sales opportunities and deals
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Opportunity
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <Target className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search opportunities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterStage}
                onChange={(e) => setFilterStage(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {stages.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage === 'all' ? 'All Stages' : stage.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
              <select
                value={filterSource}
                onChange={(e) => setFilterSource(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {sources.map((source) => (
                  <option key={source} value={source}>
                    {source === 'all' ? 'All Sources' : source.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Opportunities */}
        <div className="space-y-4">
          {filteredOpportunities.map((opportunity) => (
            <Card key={opportunity.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(opportunity.status)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{opportunity.title}</h3>
                      {getStageBadge(opportunity.stage)}
                    </div>
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center space-x-1">
                        <Building className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{opportunity.company}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{opportunity.contact}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">Owner: {opportunity.owner}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Value</p>
                    <p className="text-lg font-bold">₹{opportunity.value.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Probability</p>
                    <p className="text-lg font-bold">{opportunity.probability}%</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Expected Close</p>
                    <p className="text-sm font-medium">{opportunity.expectedClose}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Source</p>
                    <p className="text-sm capitalize">{opportunity.source.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Last Activity</p>
                    <p className="text-sm">{opportunity.lastActivity}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Expected Revenue</p>
                    <p className="text-sm font-medium">
                      ₹{Math.round(opportunity.value * opportunity.probability / 100).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Phone className="h-4 w-4 mr-1" />
                      Call
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mail className="h-4 w-4 mr-1" />
                      Email
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Pipeline Summary */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Sales Pipeline</h3>
            <Button variant="outline" size="sm">View Details</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-sm font-medium text-blue-600">Qualification</p>
              <p className="text-2xl font-bold">5</p>
              <p className="text-xs text-gray-500">₹2,40,000</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <p className="text-sm font-medium text-yellow-600">Proposal</p>
              <p className="text-2xl font-bold">3</p>
              <p className="text-xs text-gray-500">₹1,80,000</p>
            </div>
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <p className="text-sm font-medium text-orange-600">Negotiation</p>
              <p className="text-2xl font-bold">2</p>
              <p className="text-xs text-gray-500">₹2,60,000</p>
            </div>
            <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-sm font-medium text-green-600">Closed Won</p>
              <p className="text-2xl font-bold">8</p>
              <p className="text-xs text-gray-500">₹4,20,000</p>
            </div>
            <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <p className="text-sm font-medium text-red-600">Closed Lost</p>
              <p className="text-2xl font-bold">6</p>
              <p className="text-xs text-gray-500">₹3,20,000</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
