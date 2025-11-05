'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Mail, Clock,
  CheckCircle, Eye, Calendar, Filter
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

  

  

  

  // Removed unused variables: customerSatisfaction, peakHours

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
