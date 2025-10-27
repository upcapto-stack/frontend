'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  Block,
  Search,
  Filter,
  Download,
  Settings,
  Lock,
  Key,
  Database,
  Server,
  Globe,
  Clock,
  User,
  Building,
  Activity
} from 'lucide-react';

export default function TenantSecurity() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showPolicyForm, setShowPolicyForm] = useState(false);

  const securityStats = [
    {
      title: 'Security Score',
      value: '95%',
      change: '+2%',
      trend: 'up',
      icon: Shield,
      color: 'text-green-600',
      action: 'View Details'
    },
    {
      title: 'Active Threats',
      value: '5',
      change: '-2',
      trend: 'down',
      icon: AlertTriangle,
      color: 'text-yellow-600',
      action: 'View Threats'
    },
    {
      title: 'Blocked Attacks',
      value: '1,250',
      change: '+50',
      trend: 'up',
      icon: XCircle,
      color: 'text-red-600',
      action: 'View Blocked'
    },
    {
      title: 'Compliance',
      value: '98%',
      change: '+1%',
      trend: 'up',
      icon: CheckCircle,
      color: 'text-blue-600',
      action: 'View Compliance'
    }
  ];

  const securityEvents = [
    {
      date: '2024-01-15',
      event: 'Failed Login',
      tenant: 'ABC Corp',
      severity: 'High',
      action: 'Blocked IP',
      status: 'Resolved'
    },
    {
      date: '2024-01-15',
      event: 'Data Access',
      tenant: 'XYZ Ltd',
      severity: 'Medium',
      action: 'Logged',
      status: 'Monitored'
    },
    {
      date: '2024-01-15',
      event: 'API Abuse',
      tenant: 'DEF Inc',
      severity: 'High',
      action: 'Rate Limited',
      status: 'Resolved'
    },
    {
      date: '2024-01-14',
      event: 'Suspicious Activity',
      tenant: 'GHI Co',
      severity: 'High',
      action: 'Monitored',
      status: 'Investigating'
    },
    {
      date: '2024-01-14',
      event: 'Data Export',
      tenant: 'JKL Corp',
      severity: 'Medium',
      action: 'Logged',
      status: 'Resolved'
    }
  ];

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'High':
        return <Badge className="bg-red-100 text-red-800">High</Badge>;
      case 'Medium':
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'Low':
        return <Badge className="bg-green-100 text-green-800">Low</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">{severity}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Resolved':
        return <Badge className="bg-green-100 text-green-800">Resolved</Badge>;
      case 'Investigating':
        return <Badge className="bg-yellow-100 text-yellow-800">Investigating</Badge>;
      case 'Monitored':
        return <Badge className="bg-blue-100 text-blue-800">Monitored</Badge>;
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
              🔒 TENANT SECURITY
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor and manage security across all tenants
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Input
              placeholder="Search security events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Button onClick={() => setShowPolicyForm(!showPolicyForm)}>
              <Settings className="mr-2 h-4 w-4" />
              Policies
            </Button>
          </div>
        </div>

        {/* Security Overview */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-6 text-center">SECURITY OVERVIEW</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {securityStats.map((stat, index) => (
              <Card key={index} className="p-4 border-2 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <div className="flex items-center mt-1">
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

        {/* Security Policies */}
        {showPolicyForm && (
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6 text-center">SECURITY POLICIES</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Data Encryption</h3>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">AES-256 Encryption</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">TLS 1.3</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">End-to-end Encryption</span>
                  </label>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Access Control</h3>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Multi-factor Authentication</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Role-based Access</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">IP Whitelisting</span>
                  </label>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Data Privacy</h3>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">GDPR Compliance</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Data Anonymization</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Right to be Forgotten</span>
                  </label>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Audit Logging</h3>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Complete Audit Trail</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Real-time Monitoring</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Security Alerts</span>
                  </label>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Security Events */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">SECURITY EVENTS</h2>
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
                  <th className="text-left p-4">Date</th>
                  <th className="text-left p-4">Event</th>
                  <th className="text-left p-4">Tenant</th>
                  <th className="text-left p-4">Severity</th>
                  <th className="text-left p-4">Action</th>
                  <th className="text-left p-4">Status</th>
                  <th className="text-left p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {securityEvents.map((event, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="p-4 flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      {event.date}
                    </td>
                    <td className="p-4 font-medium">{event.event}</td>
                    <td className="p-4 flex items-center gap-2">
                      <Building className="h-4 w-4 text-gray-400" />
                      {event.tenant}
                    </td>
                    <td className="p-4">{getSeverityBadge(event.severity)}</td>
                    <td className="p-4">{event.action}</td>
                    <td className="p-4">{getStatusBadge(event.status)}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Block className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Search className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Security Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Security Score</h3>
              <p className="text-sm text-gray-500">95% overall security rating</p>
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Threat Detection</h3>
              <p className="text-sm text-gray-500">Real-time monitoring active</p>
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Data Protection</h3>
              <p className="text-sm text-gray-500">End-to-end encryption enabled</p>
            </div>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
