'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Users,
  DollarSign,
  Target,
  TrendingUp,
  Plus,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Upload,
  Settings,
  User,
  Building,
  BarChart3,
  Award,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

export default function SalesTeamManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const salesTeamStats = [
    {
      title: 'Total Sales Team',
      value: '50',
      change: '+5',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      action: 'View All'
    },
    {
      title: 'Active Sales',
      value: '45',
      change: '+3',
      trend: 'up',
      icon: User,
      color: 'text-green-600',
      action: 'View Active'
    },
    {
      title: 'Sales Target',
      value: '₹2,500,000',
      change: '+10%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      action: 'View Target'
    },
    {
      title: 'Sales Achieved',
      value: '₹2,200,000',
      change: '+15%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-emerald-600',
      action: 'View Achieved'
    }
  ];

  const salesTeam = [
    {
      employee: 'John D.',
      role: 'Manager',
      store: 'Store 1',
      target: '₹100,000',
      achieved: '₹95,000',
      performance: '95%',
      status: 'Active'
    },
    {
      employee: 'Jane S.',
      role: 'Sales',
      store: 'Store 2',
      target: '₹80,000',
      achieved: '₹85,000',
      performance: '106%',
      status: 'Active'
    },
    {
      employee: 'Bob W.',
      role: 'Sales',
      store: 'Store 3',
      target: '₹70,000',
      achieved: '₹65,000',
      performance: '93%',
      status: 'Active'
    },
    {
      employee: 'Alice M.',
      role: 'Sales',
      store: 'Store 4',
      target: '₹90,000',
      achieved: '₹88,000',
      performance: '98%',
      status: 'Active'
    },
    {
      employee: 'Mike R.',
      role: 'Sales',
      store: 'Store 5',
      target: '₹75,000',
      achieved: '₹72,000',
      performance: '96%',
      status: 'Active'
    }
  ];

  const getPerformanceBadge = (performance: string) => {
    const percentage = parseInt(performance);
    if (percentage >= 100) {
      return <Badge className="bg-green-100 text-green-800">{performance}</Badge>;
    } else if (percentage >= 90) {
      return <Badge className="bg-yellow-100 text-yellow-800">{performance}</Badge>;
    } else {
      return <Badge className="bg-red-100 text-red-800">{performance}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'Inactive':
        return <Badge className="bg-red-100 text-red-800">Inactive</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{status}</Badge>;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              💰 SALES TEAM MANAGEMENT
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage sales team performance and targets
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search sales team..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Button onClick={() => setShowAddForm(!showAddForm)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Member
            </Button>
          </div>
        </div>

        {/* Sales Team Statistics */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">SALES TEAM STATISTICS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {salesTeamStats.map((stat, index) => (
              <Card key={index} className="p-4 border-2 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div className="flex items-center mt-1">
                      <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-600">{stat.change}</span>
                    </div>
                  </div>
                  <stat.icon className={`h-10 w-10 ${stat.color}`} />
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  {stat.action}
                </Button>
              </Card>
            ))}
          </div>
        </Card>

        {/* Add Sales Team Member Form */}
        {showAddForm && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6 text-center">ADD SALES TEAM MEMBER</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Employee</label>
                <Input placeholder="Select employee" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Sales Role</label>
                <Input placeholder="Select sales role" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Assigned Store</label>
                <Input placeholder="Select store" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Sales Target</label>
                <Input placeholder="Enter sales target" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Commission Rate</label>
                <Input placeholder="Enter commission rate" />
              </div>
              <div className="md:col-span-2 flex justify-center">
                <Button className="w-48">
                  ADD TO SALES TEAM
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Sales Team Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">SALES TEAM TABLE</h2>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4">Employee</th>
                  <th className="text-left p-4">Role</th>
                  <th className="text-left p-4">Store</th>
                  <th className="text-left p-4">Target</th>
                  <th className="text-left p-4">Achieved</th>
                  <th className="text-left p-4">Performance</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {salesTeam.map((member, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="p-4 font-medium">{member.employee}</td>
                    <td className="p-4">{member.role}</td>
                    <td className="p-4 flex items-center gap-2">
                      <Building className="h-4 w-4 text-gray-400" />
                      {member.store}
                    </td>
                    <td className="p-4 font-mono">{member.target}</td>
                    <td className="p-4 font-mono">{member.achieved}</td>
                    <td className="p-4">{getPerformanceBadge(member.performance)}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Sales Performance Chart */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6">SALES TEAM PERFORMANCE</h2>
          <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="text-center">
              <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Sales Performance Chart</p>
              <p className="text-sm text-gray-400">Individual and team performance metrics</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
