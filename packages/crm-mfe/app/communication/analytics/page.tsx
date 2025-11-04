'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, PieChart, TrendingUp, TrendingDown, 
  Mail, MessageSquare, Phone, Bell, Users, Clock,
  CheckCircle, XCircle, AlertCircle, Star, Eye,
  Download, RefreshCw, Calendar, Filter
} from 'lucide-react';

export default function CommunicationAnalytics() {
  const [timeRange, setTimeRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('all');

  // Mock analytics data
  const analyticsStats = {
    totalMessages: 1250,
    deliveryRate: '95%',
    readRate: '85%',
    responseRate: '70%',
    averageResponse: '2.5 hours',
    customerSatisfaction: '4.8/5 Stars',
    communicationVolume: '150 per day',
    peakHours: '10 AM - 2 PM'
  };

  const communicationTrends = [
    { month: 'Jan', total: 120, email: 80, sms: 25, calls: 15 },
    { month: 'Feb', total: 135, email: 90, sms: 30, calls: 15 },
    { month: 'Mar', total: 150, email: 100, sms: 35, calls: 15 },
    { month: 'Apr', total: 165, email: 110, sms: 40, calls: 15 },
    { month: 'May', total: 180, email: 120, sms: 45, calls: 15 },
    { month: 'Jun', total: 195, email: 130, sms: 50, calls: 15 },
    { month: 'Jul', total: 210, email: 140, sms: 55, calls: 15 },
    { month: 'Aug', total: 225, email: 150, sms: 60, calls: 15 },
    { month: 'Sep', total: 240, email: 160, sms: 65, calls: 15 },
    { month: 'Oct', total: 255, email: 170, sms: 70, calls: 15 },
    { month: 'Nov', total: 270, email: 180, sms: 75, calls: 15 },
    { month: 'Dec', total: 285, email: 190, sms: 80, calls: 15 }
  ];

  const channelPerformance = [
    { channel: 'Email', messages: 600, delivery: '98%', read: '85%', response: '2.1h' },
    { channel: 'SMS', messages: 300, delivery: '95%', read: '90%', response: '1.5h' },
    { channel: 'Calls', messages: 200, delivery: '90%', read: '95%', response: '0.5h' },
    { channel: 'Notifications', messages: 150, delivery: '92%', read: '80%', response: '3.2h' }
  ];

  const topPerformers = [
    { name: 'Raj Kumar', messages: 150, satisfaction: '4.9', response: '1.2h' },
    { name: 'Priya Sharma', messages: 140, satisfaction: '4.8', response: '1.5h' },
    { name: 'Amit Singh', messages: 135, satisfaction: '4.7', response: '1.8h' },
    { name: 'Sarah Khan', messages: 130, satisfaction: '4.6', response: '2.1h' },
    { name: 'Mike Ross', messages: 125, satisfaction: '4.5', response: '2.3h' }
  ];

  const customerSatisfaction = [
    { rating: 5, count: 450, percentage: '60%' },
    { rating: 4, count: 200, percentage: '27%' },
    { rating: 3, count: 60, percentage: '8%' },
    { rating: 2, count: 25, percentage: '3%' },
    { rating: 1, count: 15, percentage: '2%' }
  ];

  const peakHours = [
    { hour: '8 AM', volume: 20 },
    { hour: '9 AM', volume: 35 },
    { hour: '10 AM', volume: 50 },
    { hour: '11 AM', volume: 45 },
    { hour: '12 PM', volume: 40 },
    { hour: '1 PM', volume: 45 },
    { hour: '2 PM', volume: 50 },
    { hour: '3 PM', volume: 35 },
    { hour: '4 PM', volume: 30 },
    { hour: '5 PM', volume: 25 },
    { hour: '6 PM', volume: 20 },
    { hour: '7 PM', volume: 15 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 Communication Analytics</h1>
          <p className="text-gray-600">Detailed communication performance metrics and insights</p>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium">Time Range:</span>
                  <Select value={timeRange} onValueChange={setTimeRange}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7d">Last 7 days</SelectItem>
                      <SelectItem value="30d">Last 30 days</SelectItem>
                      <SelectItem value="90d">Last 90 days</SelectItem>
                      <SelectItem value="1y">Last year</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium">Metric:</span>
                  <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Metrics</SelectItem>
                      <SelectItem value="delivery">Delivery Rate</SelectItem>
                      <SelectItem value="read">Read Rate</SelectItem>
                      <SelectItem value="response">Response Rate</SelectItem>
                      <SelectItem value="satisfaction">Satisfaction</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Analytics Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Total Messages</h3>
                  <Mail className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{analyticsStats.totalMessages}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Delivery Rate</h3>
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{analyticsStats.deliveryRate}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Read Rate</h3>
                  <Eye className="h-5 w-5 text-purple-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{analyticsStats.readRate}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-600">Response Rate</h3>
                  <Clock className="h-5 w-5 text-orange-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{analyticsStats.responseRate}</div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Content */}
          <Card>
            <CardHeader>
              <CardTitle>Communication Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Analytics dashboard content...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
