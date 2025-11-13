'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Lightbulb, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PieChart,
  LineChart,
  Target,
  Users,
  DollarSign,
  Package,
  Calendar,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';

export default function AnalyticsInsights() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const insights = [
    {
      id: 1,
      title: 'Sales Performance Surge',
      category: 'Sales',
      type: 'positive',
      description: 'Sales increased by 25% compared to last month',
      impact: 'high',
      confidence: 95,
      trend: 'up',
      value: '+25%',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      id: 2,
      title: 'Employee Productivity Decline',
      category: 'HR',
      type: 'negative',
      description: 'Average productivity decreased by 8% this quarter',
      impact: 'medium',
      confidence: 87,
      trend: 'down',
      value: '-8%',
      icon: TrendingDown,
      color: 'text-red-600'
    },
    {
      id: 3,
      title: 'Inventory Optimization Opportunity',
      category: 'Inventory',
      type: 'opportunity',
      description: '15% of inventory items are overstocked',
      impact: 'high',
      confidence: 92,
      trend: 'neutral',
      value: '15%',
      icon: Target,
      color: 'text-blue-600'
    },
    {
      id: 4,
      title: 'Customer Satisfaction Improvement',
      category: 'CRM',
      type: 'positive',
      description: 'Customer satisfaction scores improved by 12%',
      impact: 'medium',
      confidence: 89,
      trend: 'up',
      value: '+12%',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      id: 5,
      title: 'Cost Reduction Potential',
      category: 'Finance',
      type: 'opportunity',
      description: 'Potential savings of ₹2,50,000 in operational costs',
      impact: 'high',
      confidence: 78,
      trend: 'neutral',
      value: '₹2.5L',
      icon: DollarSign,
      color: 'text-purple-600'
    }
  ];

  const getInsightBadge = (type: string) => {
    switch (type) {
      case 'positive':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Positive</Badge>;
      case 'negative':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Negative</Badge>;
      case 'opportunity':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Opportunity</Badge>;
      default:
        return <Badge variant="outline">{type}</Badge>;
    }
  };

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">High Impact</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium Impact</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Low Impact</Badge>;
      default:
        return <Badge variant="outline">{impact}</Badge>;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <ArrowUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <ArrowDown className="h-4 w-4 text-red-500" />;
      case 'neutral':
        return <Minus className="h-4 w-4 text-gray-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const stats = [
    { title: 'Total Insights', value: '156', color: 'text-blue-600' },
    { title: 'Positive Trends', value: '89', color: 'text-green-600' },
    { title: 'Opportunities', value: '45', color: 'text-purple-600' },
    { title: 'Action Items', value: '23', color: 'text-orange-600' }
  ];

  const periods = ['week', 'month', 'quarter', 'year'];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Business Insights</h1>
            <p className="text-gray-600 dark:text-gray-400">
              AI-powered insights and recommendations for business growth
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
              Schedule Report
            </Button>
            <Button>
              <Lightbulb className="mr-2 h-4 w-4" />
              Generate Insights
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
                <Lightbulb className="h-8 w-8 text-gray-400" />
              </div>
            </Card>
          ))}
        </div>

        {/* Key Insights */}
        <div className="space-y-4">
          {insights.map((insight) => (
            <Card key={insight.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <insight.icon className={`h-8 w-8 ${insight.color}`} />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold">{insight.title}</h3>
                      {getInsightBadge(insight.type)}
                      {getImpactBadge(insight.impact)}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">{insight.description}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span>Category: {insight.category}</span>
                      <span>Confidence: {insight.confidence}%</span>
                      <span>Impact: {insight.impact}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Value</p>
                    <div className="flex items-center space-x-1">
                      {getTrendIcon(insight.trend)}
                      <p className="text-lg font-bold">{insight.value}</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500">Confidence</p>
                    <p className="text-lg font-bold">{insight.confidence}%</p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <BarChart3 className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Target className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Analytics Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Performance Trends</h3>
              <Button variant="outline" size="sm">View Details</Button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm font-medium">Sales Revenue</p>
                    <p className="text-xs text-gray-500">Last 30 days</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-green-600">+25.3%</p>
                  <p className="text-xs text-gray-500">₹2,45,000</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm font-medium">Employee Productivity</p>
                    <p className="text-xs text-gray-500">Last 30 days</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-red-600">-8.2%</p>
                  <p className="text-xs text-gray-500">87.5%</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Package className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="text-sm font-medium">Inventory Turnover</p>
                    <p className="text-xs text-gray-500">Last 30 days</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-green-600">+12.1%</p>
                  <p className="text-xs text-gray-500">4.2x</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <DollarSign className="h-5 w-5 text-purple-500" />
                  <div>
                    <p className="text-sm font-medium">Profit Margin</p>
                    <p className="text-xs text-gray-500">Last 30 days</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-green-600">+3.7%</p>
                  <p className="text-xs text-gray-500">18.5%</p>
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
                      Optimize inventory levels
                    </p>
                    <p className="text-xs text-green-600 dark:text-green-300">
                      Reduce overstock by 15% to improve cash flow
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Target className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                      Implement employee training
                    </p>
                    <p className="text-xs text-blue-600 dark:text-blue-300">
                      Address productivity decline with targeted training
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <DollarSign className="h-5 w-5 text-purple-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-purple-800 dark:text-purple-200">
                      Review operational costs
                    </p>
                    <p className="text-xs text-purple-600 dark:text-purple-300">
                      Potential savings of ₹2,50,000 identified
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-orange-800 dark:text-orange-200">
                      Monitor customer satisfaction
                    </p>
                    <p className="text-xs text-orange-600 dark:text-orange-300">
                      Recent improvements need sustained focus
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Insight Categories */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Insight Categories</h3>
            <Button variant="outline" size="sm">View All</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="font-medium">Sales</p>
              <p className="text-sm text-gray-500">45 insights</p>
            </div>
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="font-medium">HR</p>
              <p className="text-sm text-gray-500">32 insights</p>
            </div>
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <DollarSign className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <p className="font-medium">Finance</p>
              <p className="text-sm text-gray-500">28 insights</p>
            </div>
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <Package className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <p className="font-medium">Inventory</p>
              <p className="text-sm text-gray-500">23 insights</p>
            </div>
            <div className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <BarChart3 className="h-8 w-8 text-cyan-500 mx-auto mb-2" />
              <p className="font-medium">Analytics</p>
              <p className="text-sm text-gray-500">18 insights</p>
            </div>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
