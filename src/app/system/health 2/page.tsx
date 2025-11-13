'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  RefreshCw, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Server,
  Database,
  Cpu,
  HardDrive,
  Wifi,
  Shield,
  Activity,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

export default function SystemHealth() {
  const [lastRefresh, setLastRefresh] = useState(new Date().toLocaleTimeString());

  const systemMetrics = [
    {
      name: 'CPU Usage',
      value: '45%',
      status: 'good',
      trend: 'up',
      change: '+2%',
      icon: Cpu,
      color: 'text-green-600'
    },
    {
      name: 'Memory Usage',
      value: '67%',
      status: 'warning',
      trend: 'up',
      change: '+5%',
      icon: Database,
      color: 'text-yellow-600'
    },
    {
      name: 'Disk Usage',
      value: '34%',
      status: 'good',
      trend: 'down',
      change: '-1%',
      icon: HardDrive,
      color: 'text-green-600'
    },
    {
      name: 'Network Latency',
      value: '12ms',
      status: 'good',
      trend: 'down',
      change: '-2ms',
      icon: Wifi,
      color: 'text-green-600'
    }
  ];

  const services = [
    {
      name: 'Web Server',
      status: 'healthy',
      uptime: '99.9%',
      responseTime: '45ms',
      lastCheck: '2 minutes ago'
    },
    {
      name: 'Database',
      status: 'healthy',
      uptime: '99.8%',
      responseTime: '12ms',
      lastCheck: '1 minute ago'
    },
    {
      name: 'API Gateway',
      status: 'warning',
      uptime: '98.5%',
      responseTime: '120ms',
      lastCheck: '30 seconds ago'
    },
    {
      name: 'File Storage',
      status: 'healthy',
      uptime: '99.7%',
      responseTime: '8ms',
      lastCheck: '1 minute ago'
    },
    {
      name: 'Email Service',
      status: 'error',
      uptime: '95.2%',
      responseTime: '500ms',
      lastCheck: '5 minutes ago'
    }
  ];

  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'High Memory Usage',
      description: 'Memory usage has exceeded 80% threshold',
      timestamp: '2024-01-15 14:30:00',
      severity: 'medium'
    },
    {
      id: 2,
      type: 'error',
      title: 'Email Service Down',
      description: 'Email service is not responding to health checks',
      timestamp: '2024-01-15 14:25:00',
      severity: 'high'
    },
    {
      id: 3,
      type: 'info',
      title: 'Scheduled Maintenance',
      description: 'Database maintenance scheduled for tonight',
      timestamp: '2024-01-15 10:00:00',
      severity: 'low'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'healthy':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Healthy</Badge>;
      case 'warning':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Warning</Badge>;
      case 'error':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Error</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'info':
        return <CheckCircle className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-red-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-green-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const overallHealth = 'good';
  const uptime = '99.7%';
  const totalServices = services.length;
  const healthyServices = services.filter(s => s.status === 'healthy').length;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">System Health</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor system performance and health metrics
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={() => setLastRefresh(new Date().toLocaleTimeString())}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button>
              <Activity className="mr-2 h-4 w-4" />
              Run Diagnostics
            </Button>
          </div>
        </div>

        {/* Overall Health Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <Heart className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">System Health: {overallHealth.toUpperCase()}</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Overall uptime: {uptime} • Last updated: {lastRefresh}
                </p>
                <p className="text-sm text-gray-500">
                  {healthyServices} of {totalServices} services are healthy
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-green-600">{uptime}</p>
              <p className="text-sm text-gray-500">Uptime</p>
            </div>
          </div>
        </Card>

        {/* System Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {systemMetrics.map((metric, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {metric.name}
                  </p>
                  <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    {getTrendIcon(metric.trend)}
                    <span className="text-xs text-gray-500">{metric.change}</span>
                  </div>
                </div>
                <metric.icon className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Services Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Services Status</h3>
            <Button variant="outline" size="sm">View Details</Button>
          </div>
          <div className="space-y-4">
            {services.map((service, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <Server className="h-5 w-5 text-gray-500" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-medium">{service.name}</h4>
                      {getStatusBadge(service.status)}
                    </div>
                    <p className="text-xs text-gray-500">Last check: {service.lastCheck}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Uptime</p>
                    <p className="text-sm font-bold">{service.uptime}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Response Time</p>
                    <p className="text-sm font-bold">{service.responseTime}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* System Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Alerts</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium">{alert.title}</p>
                      <Badge variant="outline" className="text-xs">
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{alert.description}</p>
                    <p className="text-xs text-gray-400 mt-1">{alert.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Performance Trends</h3>
              <Button variant="outline" size="sm">View Chart</Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">CPU Usage</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">45%</p>
                  <p className="text-xs text-green-600">-2% from last hour</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Memory Usage</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">67%</p>
                  <p className="text-xs text-red-600">+5% from last hour</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Disk Usage</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">34%</p>
                  <p className="text-xs text-green-600">-1% from last hour</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Network Latency</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">12ms</p>
                  <p className="text-xs text-green-600">-2ms from last hour</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* System Information */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">System Information</h3>
            <Button variant="outline" size="sm">Export Report</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Server Information</h4>
              <div className="space-y-1 text-sm">
                <p>OS: Ubuntu 20.04 LTS</p>
                <p>Kernel: 5.4.0-74-generic</p>
                <p>Architecture: x86_64</p>
                <p>Uptime: 45 days, 12 hours</p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Application Info</h4>
              <div className="space-y-1 text-sm">
                <p>Version: 2.1.0</p>
                <p>Build: 2024.01.15</p>
                <p>Environment: Production</p>
                <p>Last Deploy: 2 days ago</p>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Database Info</h4>
              <div className="space-y-1 text-sm">
                <p>Type: PostgreSQL 13.7</p>
                <p>Size: 2.3 GB</p>
                <p>Connections: 45/100</p>
                <p>Last Backup: 6 hours ago</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
