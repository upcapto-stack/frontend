'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Plus, 
  Search, 
  Filter,
  Eye,
  Edit,
  Trash2,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  TrendingUp,
  FileText,
  BarChart3,
  Settings,
  Building,
  Package,
  DollarSign,
  Calendar,
  Activity,
  User,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

export default function TechnicianManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [specializationFilter, setSpecializationFilter] = useState('all');
  const [experienceFilter, setExperienceFilter] = useState('all');

  const [newTechnician, setNewTechnician] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    experience: ''
  });

  const technicians = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@company.com',
      phone: '+91 98765 43210',
      specialization: 'HVAC',
      experience: 'Senior',
      status: 'Active',
      servicesCompleted: 150,
      rating: 4.9
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@company.com',
      phone: '+91 98765 43211',
      specialization: 'Electrical',
      experience: 'Senior',
      status: 'Active',
      servicesCompleted: 120,
      rating: 4.8
    },
    {
      id: 3,
      name: 'Bob Wilson',
      email: 'bob@company.com',
      phone: '+91 98765 43212',
      specialization: 'Plumbing',
      experience: 'Junior',
      status: 'Active',
      servicesCompleted: 100,
      rating: 4.7
    },
    {
      id: 4,
      name: 'Alice Brown',
      email: 'alice@company.com',
      phone: '+91 98765 43213',
      specialization: 'General',
      experience: 'Senior',
      status: 'Active',
      servicesCompleted: 80,
      rating: 4.6
    },
    {
      id: 5,
      name: 'Mike Johnson',
      email: 'mike@company.com',
      phone: '+91 98765 43214',
      specialization: 'HVAC',
      experience: 'Junior',
      status: 'Active',
      servicesCompleted: 60,
      rating: 4.5
    }
  ];

  const specializations = [
    'HVAC',
    'Electrical',
    'Plumbing',
    'General',
    'IT Support',
    'Mechanical'
  ];

  const experienceLevels = [
    'Junior',
    'Senior',
    'Expert',
    'Lead'
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'Inactive':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Inactive</Badge>;
      case 'Busy':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Busy</Badge>;
      case 'Available':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Available</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getExperienceBadge = (experience: string) => {
    switch (experience) {
      case 'Junior':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Junior</Badge>;
      case 'Senior':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Senior</Badge>;
      case 'Expert':
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">Expert</Badge>;
      case 'Lead':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Lead</Badge>;
      default:
        return <Badge variant="outline">{experience}</Badge>;
    }
  };

  const handleAddTechnician = () => {
    if (newTechnician.name && newTechnician.email && newTechnician.phone && newTechnician.specialization && newTechnician.experience) {
      setNewTechnician({
        name: '',
        email: '',
        phone: '',
        specialization: '',
        experience: ''
      });
    }
  };

  const filteredTechnicians = technicians.filter(technician => {
    const matchesSearch = technician.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         technician.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         technician.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || technician.status === statusFilter;
    const matchesSpecialization = specializationFilter === 'all' || technician.specialization === specializationFilter;
    const matchesExperience = experienceFilter === 'all' || technician.experience === experienceFilter;
    
    return matchesSearch && matchesStatus && matchesSpecialization && matchesExperience;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Technician Management</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage technician information and assignments
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Technician
            </Button>
          </div>
        </div>

        {/* Technician Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Technicians</p>
                <p className="text-2xl font-bold text-blue-600">150</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Technicians</p>
                <p className="text-2xl font-bold text-green-600">120</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Available</p>
                <p className="text-2xl font-bold text-blue-600">80</p>
              </div>
              <Clock className="h-8 w-8 text-blue-500" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Busy Technicians</p>
                <p className="text-2xl font-bold text-yellow-600">40</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
          </Card>
        </div>

        {/* Add Technician */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Plus className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Add Technician</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Technician Name
              </label>
              <Input
                placeholder="Enter technician name"
                value={newTechnician.name}
                onChange={(e) => setNewTechnician({...newTechnician, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <Input
                type="email"
                placeholder="Enter email address"
                value={newTechnician.email}
                onChange={(e) => setNewTechnician({...newTechnician, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Phone
              </label>
              <Input
                placeholder="Enter phone number"
                value={newTechnician.phone}
                onChange={(e) => setNewTechnician({...newTechnician, phone: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Specialization
              </label>
              <select
                value={newTechnician.specialization}
                onChange={(e) => setNewTechnician({...newTechnician, specialization: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select specialization</option>
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Experience Level
              </label>
              <select
                value={newTechnician.experience}
                onChange={(e) => setNewTechnician({...newTechnician, experience: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select experience level</option>
                {experienceLevels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <Button onClick={handleAddTechnician} className="w-full">
                <Plus className="mr-2 h-4 w-4" />
                Add Technician
              </Button>
            </div>
          </div>
        </Card>

        {/* Search & Filters */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Search & Filters</h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search technicians..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Busy">Busy</option>
                <option value="Available">Available</option>
              </select>
            </div>
            <div>
              <select
                value={specializationFilter}
                onChange={(e) => setSpecializationFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Specializations</option>
                {specializations.map((spec) => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
            <div>
              <select
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Experience</option>
                {experienceLevels.map((level) => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Technicians Table */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Technicians</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {filteredTechnicians.length} technicians found
              </span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium">Name</th>
                  <th className="text-left py-3 px-4 font-medium">Email</th>
                  <th className="text-left py-3 px-4 font-medium">Phone</th>
                  <th className="text-left py-3 px-4 font-medium">Specialization</th>
                  <th className="text-left py-3 px-4 font-medium">Experience</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredTechnicians.map((technician) => (
                  <tr key={technician.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{technician.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span>{technician.email}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-gray-400" />
                        <span>{technician.phone}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{technician.specialization}</span>
                    </td>
                    <td className="py-3 px-4">
                      {getExperienceBadge(technician.experience)}
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(technician.status)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
