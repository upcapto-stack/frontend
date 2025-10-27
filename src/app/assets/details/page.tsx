'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Package,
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
  Users,
  FileText,
  BarChart3,
  Settings,
  Building,
  DollarSign,
  MapPin,
  Tag,
  Hash,
  Wrench,
  Shield,
  Archive,
  Calendar,
  Phone,
  Mail,
  History,
  Star
} from 'lucide-react';

export default function AssetDetails() {
  const [activeTab, setActiveTab] = useState('overview');
  const [assetId, setAssetId] = useState('AST-001');

  const asset = {
    id: 'AST-001',
    name: 'Dell Laptop - XPS 13',
    category: 'IT Equipment',
    subcategory: 'Laptop',
    brand: 'Dell',
    model: 'XPS 13',
    serialNumber: 'DLXPS13001',
    status: 'Active',
    condition: 'Good',
    location: 'IT Department',
    department: 'IT',
    assignedTo: 'John Doe',
    purchaseDate: '2024-01-15',
    purchasePrice: 75000,
    currentValue: 60000,
    lastMaintenance: '2024-01-10',
    nextMaintenance: '2024-04-10',
    warrantyExpiry: '2025-01-15',
    description: 'High-performance laptop for development work',
    tags: ['laptop', 'development', 'portable'],
    notes: 'Primary development machine for John Doe',
    supplier: 'Dell Technologies',
    warrantyType: 'Standard',
    depreciationMethod: 'Straight Line',
    usefulLife: '3 years',
    maintenanceInterval: '3 months'
  };

  const maintenanceHistory = [
    {
      id: 'MNT-001',
      date: '2024-01-10',
      type: 'Routine Maintenance',
      description: 'Software updates and system optimization',
      technician: 'Alice Brown',
      status: 'Completed',
      cost: 0,
      notes: 'System running smoothly after updates'
    },
    {
      id: 'MNT-002',
      date: '2023-10-15',
      type: 'Hardware Check',
      description: 'Battery replacement and keyboard cleaning',
      technician: 'Bob Wilson',
      status: 'Completed',
      cost: 5000,
      notes: 'Battery replaced, keyboard cleaned'
    },
    {
      id: 'MNT-003',
      date: '2023-07-20',
      type: 'Software Installation',
      description: 'Operating system reinstallation',
      technician: 'Alice Brown',
      status: 'Completed',
      cost: 0,
      notes: 'Fresh OS installation completed'
    }
  ];

  const transferHistory = [
    {
      id: 'TRF-001',
      date: '2024-01-15',
      from: 'IT Department',
      to: 'IT Department',
      reason: 'Initial Assignment',
      status: 'Completed',
      approvedBy: 'Mike Johnson'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Active</Badge>;
      case 'Inactive':
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">Inactive</Badge>;
      case 'Maintenance':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Maintenance</Badge>;
      case 'Retired':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Retired</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{status}</Badge>;
    }
  };

  const getConditionBadge = (condition: string) => {
    switch (condition) {
      case 'Excellent':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Excellent</Badge>;
      case 'Good':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Good</Badge>;
      case 'Fair':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Fair</Badge>;
      case 'Poor':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Poor</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200">{condition}</Badge>;
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Package },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench },
    { id: 'transfers', label: 'Transfers', icon: TrendingUp },
    { id: 'history', label: 'History', icon: History },
    { id: 'documents', label: 'Documents', icon: FileText }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Asset Details</h1>
            <p className="text-gray-600 dark:text-gray-400">
              View and manage individual asset details
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline">
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
            <Button>
              <Wrench className="mr-2 h-4 w-4" />
              Schedule Maintenance
            </Button>
          </div>
        </div>

        {/* Asset Info */}
        <Card className="p-6">
          <div className="flex items-start space-x-6">
            <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <Package className="h-10 w-10 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <h2 className="text-2xl font-semibold">{asset.name}</h2>
                {getStatusBadge(asset.status)}
                {getConditionBadge(asset.condition)}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Asset ID</p>
                  <p className="font-medium">{asset.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Serial Number</p>
                  <p className="font-medium">{asset.serialNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="font-medium">{asset.category} - {asset.subcategory}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Brand & Model</p>
                  <p className="font-medium">{asset.brand} {asset.model}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">{asset.location} - {asset.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Assigned To</p>
                  <p className="font-medium">{asset.assignedTo}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Financial Information */}
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <DollarSign className="h-5 w-5 text-green-500" />
                <h3 className="text-lg font-semibold">Financial Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <p className="text-sm text-gray-500">Purchase Price</p>
                  <p className="text-2xl font-bold text-green-600">₹{asset.purchasePrice.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">Purchased on {asset.purchaseDate}</p>
                </div>
                <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <p className="text-sm text-gray-500">Current Value</p>
                  <p className="text-2xl font-bold text-blue-600">₹{asset.currentValue.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">Depreciated value</p>
                </div>
                <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <p className="text-sm text-gray-500">Depreciation</p>
                  <p className="text-2xl font-bold text-red-600">₹{(asset.purchasePrice - asset.currentValue).toLocaleString()}</p>
                  <p className="text-sm text-gray-500">Total depreciation</p>
                </div>
              </div>
            </Card>

            {/* Maintenance Information */}
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Wrench className="h-5 w-5 text-yellow-500" />
                <h3 className="text-lg font-semibold">Maintenance Information</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <p className="text-sm text-gray-500">Last Maintenance</p>
                  <p className="text-lg font-semibold">{asset.lastMaintenance}</p>
                  <p className="text-sm text-gray-500">Routine maintenance completed</p>
                </div>
                <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <p className="text-sm text-gray-500">Next Maintenance</p>
                  <p className="text-lg font-semibold">{asset.nextMaintenance}</p>
                  <p className="text-sm text-gray-500">Scheduled maintenance</p>
                </div>
              </div>
            </Card>

            {/* Additional Information */}
            <Card className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <FileText className="h-5 w-5 text-purple-500" />
                <h3 className="text-lg font-semibold">Additional Information</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Description</p>
                  <p className="text-sm">{asset.description}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Notes</p>
                  <p className="text-sm">{asset.notes}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Tags</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {asset.tags.map((tag, index) => (
                      <Badge key={index} variant="outline">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'maintenance' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Maintenance History</h3>
                <Button>
                  <Wrench className="mr-2 h-4 w-4" />
                  Schedule Maintenance
                </Button>
              </div>
              <div className="space-y-4">
                {maintenanceHistory.map((maintenance) => (
                  <div key={maintenance.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Wrench className="h-8 w-8 text-yellow-500" />
                      <div>
                        <h4 className="font-semibold">{maintenance.type}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{maintenance.description}</p>
                        <p className="text-sm text-gray-500">Technician: {maintenance.technician}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{maintenance.date}</p>
                      <p className="text-sm text-gray-500">Cost: ₹{maintenance.cost.toLocaleString()}</p>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        {maintenance.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'transfers' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Transfer History</h3>
                <Button>
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Transfer Asset
                </Button>
              </div>
              <div className="space-y-4">
                {transferHistory.map((transfer) => (
                  <div key={transfer.id} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <TrendingUp className="h-8 w-8 text-blue-500" />
                      <div>
                        <h4 className="font-semibold">Asset Transfer</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          From {transfer.from} to {transfer.to}
                        </p>
                        <p className="text-sm text-gray-500">Reason: {transfer.reason}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{transfer.date}</p>
                      <p className="text-sm text-gray-500">Approved by: {transfer.approvedBy}</p>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        {transfer.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Asset History</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div className="flex-1">
                    <p className="font-medium">Asset created</p>
                    <p className="text-sm text-gray-500">Asset was added to the system</p>
                  </div>
                  <span className="text-sm text-gray-500">2024-01-15</span>
                </div>
                <div className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <Wrench className="h-5 w-5 text-yellow-500" />
                  <div className="flex-1">
                    <p className="font-medium">Maintenance completed</p>
                    <p className="text-sm text-gray-500">Routine maintenance completed</p>
                  </div>
                  <span className="text-sm text-gray-500">2024-01-10</span>
                </div>
                <div className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                  <div className="flex-1">
                    <p className="font-medium">Asset assigned</p>
                    <p className="text-sm text-gray-500">Asset assigned to John Doe</p>
                  </div>
                  <span className="text-sm text-gray-500">2024-01-15</span>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Asset Documents</h3>
                <Button>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Document
                </Button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <FileText className="h-8 w-8 text-blue-500" />
                    <div>
                      <h4 className="font-semibold">Purchase Invoice</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Original purchase invoice</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <FileText className="h-8 w-8 text-green-500" />
                    <div>
                      <h4 className="font-semibold">Warranty Certificate</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Manufacturer warranty certificate</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
