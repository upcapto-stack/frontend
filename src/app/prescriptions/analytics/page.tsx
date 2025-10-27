'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  CheckCircle,
  AlertTriangle,
  Clock,
  Users,
  Pill,
  FileText,
  Calendar,
  Activity,
  Target,
  PieChart,
  LineChart
} from 'lucide-react';

export default function PrescriptionAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const keyMetrics = [
    { title: 'Prescription Rate', value: '95%', color: 'text-blue-600', change: '+5%', trend: 'up' },
    { title: 'Approval Rate', value: '90%', color: 'text-green-600', change: '+3%', trend: 'up' },
    { title: 'Compliance Rate', value: '85%', color: 'text-purple-600', change: '+2%', trend: 'up' },
    { title: 'Error Rate', value: '2%', color: 'text-red-600', change: '-1%', trend: 'down' }
  ];

  const prescriptionTrends = [
    { month: 'Jan', prescriptions: 120, approvals: 110, dispensed: 105 },
    { month: 'Feb', prescriptions: 135, approvals: 125, dispensed: 120 },
    { month: 'Mar', prescriptions: 150, approvals: 140, dispensed: 135 },
    { month: 'Apr', prescriptions: 140, approvals: 130, dispensed: 125 },
    { month: 'May', prescriptions: 160, approvals: 150, dispensed: 145 },
    { month: 'Jun', prescriptions: 170, approvals: 160, dispensed: 155 }
  ];

  const topMedications = [
    { name: 'Lisinopril', prescriptions: 150, usageRate: 12, trend: 'up' },
    { name: 'Metformin', prescriptions: 120, usageRate: 10, trend: 'up' },
    { name: 'Amlodipine', prescriptions: 100, usageRate: 8, trend: 'down' },
    { name: 'Omeprazole', prescriptions: 90, usageRate: 7, trend: 'up' },
    { name: 'Atorvastatin', prescriptions: 80, usageRate: 6, trend: 'up' }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const periods = ['week', 'month', 'quarter', 'year'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Prescription Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Analytics and insights for prescription management
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {periods.map((period) => (
                <option key={period} value={period}>
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </option>
              ))}
            </select>
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Custom Range
            </Button>
            <Button>
              <FileText className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {keyMetrics.map((metric, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {metric.title}
                  </p>
                  <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    {getTrendIcon(metric.trend)}
                    <span className={`text-xs ${getTrendColor(metric.trend)}`}>{metric.change}</span>
                  </div>
                </div>
                <BarChart3 className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Prescription Trends Chart */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Prescription Trends</h3>
            <Button variant="outline" size="sm">View Details</Button>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center">
            <LineChart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Prescription Trends Chart</p>
            <p className="text-sm text-gray-400 mt-2">Visual representation of prescription trends over time</p>
            <div className="mt-4 grid grid-cols-6 gap-4">
              {prescriptionTrends.map((trend, index) => (
                <div key={index} className="text-center">
                  <p className="text-xs text-gray-500">{trend.month}</p>
                  <div className="mt-2 space-y-1">
                    <div className="h-2 bg-blue-500 rounded" style={{ width: `${(trend.prescriptions / 170) * 100}%` }}></div>
                    <div className="h-2 bg-green-500 rounded" style={{ width: `${(trend.approvals / 170) * 100}%` }}></div>
                    <div className="h-2 bg-purple-500 rounded" style={{ width: `${(trend.dispensed / 170) * 100}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center space-x-6 mt-4 text-xs">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span>Prescriptions</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span>Approvals</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-purple-500 rounded"></div>
                <span>Dispensed</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Top Prescribed Medications */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Top Prescribed Medications</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="space-y-4">
            {topMedications.map((medication, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded flex items-center justify-center">
                    <Pill className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">{medication.name}</p>
                    <p className="text-sm text-gray-500">Usage Rate: {medication.usageRate}%</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-bold">{medication.prescriptions} prescriptions</p>
                    <div className="flex items-center space-x-1">
                      {getTrendIcon(medication.trend)}
                      <span className={`text-xs ${getTrendColor(medication.trend)}`}>
                        {medication.trend === 'up' ? '+5%' : '-2%'}
                      </span>
                    </div>
                  </div>
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${medication.usageRate}%` }}
                    ></div>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <BarChart3 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Analytics Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Performance Metrics</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">Prescription Success Rate</p>
                    <p className="text-xs text-gray-500">Last 30 days</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-green-600">95.2%</p>
                  <p className="text-xs text-green-600">+2.1%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium">Approval Rate</p>
                    <p className="text-xs text-gray-500">Last 30 days</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-blue-600">90.5%</p>
                  <p className="text-xs text-green-600">+1.8%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-purple-500" />
                  <div>
                    <p className="text-sm font-medium">Patient Compliance</p>
                    <p className="text-xs text-gray-500">Last 30 days</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-purple-600">85.3%</p>
                  <p className="text-xs text-green-600">+3.2%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <div>
                    <p className="text-sm font-medium">Error Rate</p>
                    <p className="text-xs text-gray-500">Last 30 days</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-red-600">2.1%</p>
                  <p className="text-xs text-green-600">-0.5%</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recommendations</h3>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-green-800 dark:text-green-200">
                      Optimize prescription workflow
                    </p>
                    <p className="text-xs text-green-600 dark:text-green-300">
                      Current approval rate is excellent at 90.5%
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Target className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                      Focus on compliance improvement
                    </p>
                    <p className="text-xs text-blue-600 dark:text-blue-300">
                      Patient compliance can be improved with better education
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <PieChart className="h-5 w-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-purple-800 dark:text-purple-200">
                      Monitor medication trends
                    </p>
                    <p className="text-xs text-purple-600 dark:text-purple-300">
                      Lisinopril usage is increasing, consider stock levels
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-orange-800 dark:text-orange-200">
                      Review error patterns
                    </p>
                    <p className="text-xs text-orange-600 dark:text-orange-300">
                      Error rate is low but monitor for patterns
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Analytics Tools */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Analytics Tools</h3>
            <Button variant="outline" size="sm">Configure</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <BarChart3 className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="font-medium">Performance Metrics</p>
              <p className="text-sm text-gray-500">Real-time monitoring</p>
            </div>
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <PieChart className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="font-medium">Usage Analytics</p>
              <p className="text-sm text-gray-500">Medication patterns</p>
            </div>
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <LineChart className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <p className="font-medium">Trend Analysis</p>
              <p className="text-sm text-gray-500">Historical data</p>
            </div>
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <Target className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <p className="font-medium">Predictive Analytics</p>
              <p className="text-sm text-gray-500">Future insights</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
