'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Activity, 
  Server, 
  Database, 
  Globe, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  TrendingUp,
  TrendingDown,
  Cpu,
  HardDrive,
  Wifi,
  Shield,
  Zap,
  BarChart3
} from 'lucide-react';

export default function SystemMonitoring() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('24h');

  const systemMetrics = {
    uptime: '99.9%',
    responseTime: '120ms',
    cpuUsage: '45%',
    memoryUsage: '68%',
    diskUsage: '42%',
    networkLatency: '15ms',
    activeUsers: '1,180',
    requestsPerMinute: '2,450'
  };

  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'High CPU Usage',
      description: 'CPU usage has exceeded 80% for the last 10 minutes',
      timestamp: '2024-01-11 14:30:25',
      severity: 'medium',
      status: 'active'
    },
    {
      id: 2,
      type: 'info',
      title: 'Database Backup Completed',
      description: 'Daily backup completed successfully',
      timestamp: '2024-01-11 02:00:00',
      severity: 'low',
      status: 'resolved'
    },
    {
      id: 3,
      type: 'error',
      title: 'API Rate Limit Exceeded',
      description: 'API rate limit exceeded for user ID 12345',
      timestamp: '2024-01-11 13:45:12',
      severity: 'high',
      status: 'active'
    }
  ];

  const services = [
    {
      name: 'Authentication Service',
      status: 'healthy',
      uptime: '99.9%',
      responseTime: '45ms',
      requests: '12,450',
      errors: '2'
    },
    {
      name: 'Database Service',
      status: 'healthy',
      uptime: '99.8%',
      responseTime: '120ms',
      requests: '8,920',
      errors: '0'
    },
    {
      name: 'API Gateway',
      status: 'warning',
      uptime: '99.5%',
      responseTime: '180ms',
      requests: '25,680',
      errors: '15'
    },
    {
      name: 'File Storage',
      status: 'healthy',
      uptime: '99.9%',
      responseTime: '95ms',
      requests: '5,230',
      errors: '1'
    },
    {
      name: 'Notification Service',
      status: 'healthy',
      uptime: '99.7%',
      responseTime: '60ms',
      requests: '3,450',
      errors: '0'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-100 text-green-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low':
        return 'bg-blue-100 text-blue-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">🔍 System Monitoring</h1>
          <p className="text-gray-600 mt-2">Real-time system health and performance monitoring</p>
        </div>

        {/* System Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">System Health</CardTitle>
              <Activity className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">Healthy</div>
              <p className="text-xs text-green-600">All systems operational</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">Uptime</CardTitle>
              <Server className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{systemMetrics.uptime}</div>
              <p className="text-xs text-green-600">Last 30 days</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-800">Response Time</CardTitle>
              <Zap className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{systemMetrics.responseTime}</div>
              <p className="text-xs text-green-600">Average response time</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">Active Users</CardTitle>
              <Globe className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{systemMetrics.activeUsers}</div>
              <p className="text-xs text-green-600">Currently online</p>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900">📊 Performance Metrics</CardTitle>
              <CardDescription>Real-time system performance indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Cpu className="h-4 w-4 text-blue-600" />
                    <span className="font-semibold text-blue-800">CPU Usage</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">{systemMetrics.cpuUsage}</div>
                  <div className="text-sm text-gray-600">Average load</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <HardDrive className="h-4 w-4 text-green-600" />
                    <span className="font-semibold text-green-800">Memory Usage</span>
                  </div>
                  <div className="text-2xl font-bold text-green-600">{systemMetrics.memoryUsage}</div>
                  <div className="text-sm text-gray-600">RAM utilization</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Database className="h-4 w-4 text-purple-600" />
                    <span className="font-semibold text-purple-800">Disk Usage</span>
                  </div>
                  <div className="text-2xl font-bold text-purple-600">{systemMetrics.diskUsage}</div>
                  <div className="text-sm text-gray-600">Storage used</div>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Wifi className="h-4 w-4 text-orange-600" />
                    <span className="font-semibold text-orange-800">Network Latency</span>
                  </div>
                  <div className="text-2xl font-bold text-orange-600">{systemMetrics.networkLatency}</div>
                  <div className="text-sm text-gray-600">Average latency</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900">🚨 System Alerts</CardTitle>
              <CardDescription>Recent system alerts and notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div key={alert.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="flex-shrink-0">
                      {alert.type === 'error' && <AlertTriangle className="h-5 w-5 text-red-500" />}
                      {alert.type === 'warning' && <AlertTriangle className="h-5 w-5 text-yellow-500" />}
                      {alert.type === 'info' && <CheckCircle className="h-5 w-5 text-blue-500" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{alert.title}</span>
                        <Badge variant="secondary" className={getSeverityColor(alert.severity)}>
                          {alert.severity}
                        </Badge>
                        <Badge 
                          variant="secondary" 
                          className={alert.status === 'active' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}
                        >
                          {alert.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{alert.description}</p>
                      <p className="text-xs text-gray-500">{alert.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Services Status */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">🔧 Services Status</CardTitle>
            <CardDescription>Status of all system services and components</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3 font-semibold">Service</th>
                    <th className="text-left p-3 font-semibold">Status</th>
                    <th className="text-left p-3 font-semibold">Uptime</th>
                    <th className="text-left p-3 font-semibold">Response Time</th>
                    <th className="text-left p-3 font-semibold">Requests</th>
                    <th className="text-left p-3 font-semibold">Errors</th>
                    <th className="text-left p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-medium">{service.name}</td>
                      <td className="p-3">
                        <Badge variant="secondary" className={getStatusColor(service.status)}>
                          {service.status}
                        </Badge>
                      </td>
                      <td className="p-3 text-green-600 font-semibold">{service.uptime}</td>
                      <td className="p-3">{service.responseTime}</td>
                      <td className="p-3">{service.requests.toLocaleString()}</td>
                      <td className="p-3">
                        <span className={service.errors === '0' ? 'text-green-600' : 'text-red-600'}>
                          {service.errors}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline">Restart</Button>
                          <Button size="sm" variant="outline">Logs</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Activity className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-lg">System Health</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full">View Health Report</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <BarChart3 className="h-12 w-12 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-lg">Performance Analytics</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">View Analytics</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Shield className="h-12 w-12 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-lg">Security Monitoring</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">Security Dashboard</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Clock className="h-12 w-12 mx-auto text-orange-600 mb-2" />
              <CardTitle className="text-lg">Alert Management</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline">Manage Alerts</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
