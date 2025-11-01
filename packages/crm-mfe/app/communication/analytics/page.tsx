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

  
  const handleRefreshCwclassNameh4w4Refresh = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                  Refresh clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                  Refresh functionality
  };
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
                <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleRefreshCwclassNameh4w4Refresh}>
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </Button>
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

  
  const handleDownloadclassNameh4w4Export = () => {
    console.log('<Download className="h-4 w-4" />
                  Export clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                  Export functionality
  };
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

  
  const handleRefreshCwclassNameh4w4Refresh = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                  Refresh clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                  Refresh functionality
  };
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
                <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleRefreshCwclassNameh4w4Refresh}>
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </Button>
                <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleDownloadclassNameh4w4Export}>
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.totalMessages}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.deliveryRate}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Read Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.readRate}</p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.responseRate}</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8% from last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Average Response</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.averageResponse}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-0.3h from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.customerSatisfaction}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+0.2 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Communication Volume</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.communicationVolume}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+15 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Peak Hours</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.peakHours}</p>
                <div className="mt-2 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600">Most active time</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Communication Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Communication Trends
              </CardTitle>
              <CardDescription>Message volume over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between space-x-2">
                {communicationTrends.slice(-6).map((trend, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(trend.total / 300) * 200}px` }}>
                      <div className="w-full h-full bg-blue-500 rounded-t"></div>
                    </div>
                    <span className="text-xs text-gray-600">{trend.month}</span>
                    <span className="text-xs font-medium">{trend.total}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center space-x-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm text-gray-600">Total Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-600">Email</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-sm text-gray-600">SMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm text-gray-600">Calls</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Channel Performance
              </CardTitle>
              <CardDescription>Performance by communication channel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-green-500' : 
                        index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <span className="font-medium">{channel.channel}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{channel.messages} msgs</span>
                      <span className="text-green-600">{channel.delivery}</span>
                      <span className="text-blue-600">{channel.read}</span>
                      <span className="text-purple-600">{channel.response}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performers and Customer Satisfaction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performers
              </CardTitle>
              <CardDescription>Best performing team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{performer.name}</p>
                        <p className="text-sm text-gray-600">{performer.messages} messages</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{performer.satisfaction}</p>
                      <p className="text-xs text-gray-600">{performer.response}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Customer Satisfaction
              </CardTitle>
              <CardDescription>Rating distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerSatisfaction.map((rating, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rating.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: rating.percentage }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12">{rating.count}</span>
                    <span className="text-sm text-gray-600 w-8">{rating.percentage}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Peak Hours Analysis
            </CardTitle>
            <CardDescription>Communication volume by hour of day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-1">
              {peakHours.map((hour, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(hour.volume / 50) * 200}px` }}>
                    <div className="w-full h-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"></div>
                  </div>
                  <span className="text-xs text-gray-600">{hour.hour}</span>
                  <span className="text-xs font-medium">{hour.volume}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary and Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">High Delivery Rate</p>
                    <p className="text-sm text-gray-600">95% delivery rate shows excellent system performance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Response Time Improvement</p>
                    <p className="text-sm text-gray-600">Average response time can be reduced by 0.5 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Growing Volume</p>
                    <p className="text-sm text-gray-600">Communication volume increased by 12% this month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">Optimize Peak Hours</p>
                  <p className="text-sm text-blue-700">Add more staff during 10 AM - 2 PM peak hours</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-900">Improve Response Time</p>
                  <p className="text-sm text-green-700">Implement automated responses for common queries</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="font-medium text-purple-900">Channel Optimization</p>
                  <p className="text-sm text-purple-700">Focus on SMS channel which has 90% read rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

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

  
  const handleDownloadclassNameh4w4Export = () => {
    console.log('<Download className="h-4 w-4" />
                  Export clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                  Export functionality
  };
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
                <Button variant="outline" className="flex items-center gap-2">
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </Button>
                <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleDownloadclassNameh4w4Export}>
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.totalMessages}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.deliveryRate}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Read Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.readRate}</p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.responseRate}</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8% from last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Average Response</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.averageResponse}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-0.3h from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.customerSatisfaction}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+0.2 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Communication Volume</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.communicationVolume}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+15 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Peak Hours</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.peakHours}</p>
                <div className="mt-2 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600">Most active time</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Communication Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Communication Trends
              </CardTitle>
              <CardDescription>Message volume over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between space-x-2">
                {communicationTrends.slice(-6).map((trend, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(trend.total / 300) * 200}px` }}>
                      <div className="w-full h-full bg-blue-500 rounded-t"></div>
                    </div>
                    <span className="text-xs text-gray-600">{trend.month}</span>
                    <span className="text-xs font-medium">{trend.total}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center space-x-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm text-gray-600">Total Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-600">Email</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-sm text-gray-600">SMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm text-gray-600">Calls</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Channel Performance
              </CardTitle>
              <CardDescription>Performance by communication channel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-green-500' : 
                        index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <span className="font-medium">{channel.channel}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{channel.messages} msgs</span>
                      <span className="text-green-600">{channel.delivery}</span>
                      <span className="text-blue-600">{channel.read}</span>
                      <span className="text-purple-600">{channel.response}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performers and Customer Satisfaction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performers
              </CardTitle>
              <CardDescription>Best performing team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{performer.name}</p>
                        <p className="text-sm text-gray-600">{performer.messages} messages</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{performer.satisfaction}</p>
                      <p className="text-xs text-gray-600">{performer.response}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Customer Satisfaction
              </CardTitle>
              <CardDescription>Rating distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerSatisfaction.map((rating, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rating.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: rating.percentage }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12">{rating.count}</span>
                    <span className="text-sm text-gray-600 w-8">{rating.percentage}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Peak Hours Analysis
            </CardTitle>
            <CardDescription>Communication volume by hour of day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-1">
              {peakHours.map((hour, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(hour.volume / 50) * 200}px` }}>
                    <div className="w-full h-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"></div>
                  </div>
                  <span className="text-xs text-gray-600">{hour.hour}</span>
                  <span className="text-xs font-medium">{hour.volume}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary and Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">High Delivery Rate</p>
                    <p className="text-sm text-gray-600">95% delivery rate shows excellent system performance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Response Time Improvement</p>
                    <p className="text-sm text-gray-600">Average response time can be reduced by 0.5 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Growing Volume</p>
                    <p className="text-sm text-gray-600">Communication volume increased by 12% this month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">Optimize Peak Hours</p>
                  <p className="text-sm text-blue-700">Add more staff during 10 AM - 2 PM peak hours</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-900">Improve Response Time</p>
                  <p className="text-sm text-green-700">Implement automated responses for common queries</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="font-medium text-purple-900">Channel Optimization</p>
                  <p className="text-sm text-purple-700">Focus on SMS channel which has 90% read rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.totalMessages}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.deliveryRate}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Read Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.readRate}</p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.responseRate}</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8% from last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Average Response</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.averageResponse}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-0.3h from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.customerSatisfaction}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+0.2 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Communication Volume</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.communicationVolume}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+15 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Peak Hours</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.peakHours}</p>
                <div className="mt-2 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600">Most active time</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Communication Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Communication Trends
              </CardTitle>
              <CardDescription>Message volume over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between space-x-2">
                {communicationTrends.slice(-6).map((trend, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(trend.total / 300) * 200}px` }}>
                      <div className="w-full h-full bg-blue-500 rounded-t"></div>
                    </div>
                    <span className="text-xs text-gray-600">{trend.month}</span>
                    <span className="text-xs font-medium">{trend.total}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center space-x-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm text-gray-600">Total Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-600">Email</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-sm text-gray-600">SMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm text-gray-600">Calls</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Channel Performance
              </CardTitle>
              <CardDescription>Performance by communication channel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-green-500' : 
                        index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <span className="font-medium">{channel.channel}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{channel.messages} msgs</span>
                      <span className="text-green-600">{channel.delivery}</span>
                      <span className="text-blue-600">{channel.read}</span>
                      <span className="text-purple-600">{channel.response}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performers and Customer Satisfaction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performers
              </CardTitle>
              <CardDescription>Best performing team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{performer.name}</p>
                        <p className="text-sm text-gray-600">{performer.messages} messages</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{performer.satisfaction}</p>
                      <p className="text-xs text-gray-600">{performer.response}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Customer Satisfaction
              </CardTitle>
              <CardDescription>Rating distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerSatisfaction.map((rating, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rating.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: rating.percentage }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12">{rating.count}</span>
                    <span className="text-sm text-gray-600 w-8">{rating.percentage}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Peak Hours Analysis
            </CardTitle>
            <CardDescription>Communication volume by hour of day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-1">
              {peakHours.map((hour, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(hour.volume / 50) * 200}px` }}>
                    <div className="w-full h-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"></div>
                  </div>
                  <span className="text-xs text-gray-600">{hour.hour}</span>
                  <span className="text-xs font-medium">{hour.volume}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary and Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">High Delivery Rate</p>
                    <p className="text-sm text-gray-600">95% delivery rate shows excellent system performance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Response Time Improvement</p>
                    <p className="text-sm text-gray-600">Average response time can be reduced by 0.5 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Growing Volume</p>
                    <p className="text-sm text-gray-600">Communication volume increased by 12% this month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">Optimize Peak Hours</p>
                  <p className="text-sm text-blue-700">Add more staff during 10 AM - 2 PM peak hours</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-900">Improve Response Time</p>
                  <p className="text-sm text-green-700">Implement automated responses for common queries</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="font-medium text-purple-900">Channel Optimization</p>
                  <p className="text-sm text-purple-700">Focus on SMS channel which has 90% read rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.totalMessages}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.deliveryRate}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Read Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.readRate}</p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.responseRate}</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8% from last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Average Response</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.averageResponse}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-0.3h from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.customerSatisfaction}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+0.2 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Communication Volume</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.communicationVolume}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+15 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Peak Hours</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.peakHours}</p>
                <div className="mt-2 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600">Most active time</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Communication Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Communication Trends
              </CardTitle>
              <CardDescription>Message volume over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between space-x-2">
                {communicationTrends.slice(-6).map((trend, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(trend.total / 300) * 200}px` }}>
                      <div className="w-full h-full bg-blue-500 rounded-t"></div>
                    </div>
                    <span className="text-xs text-gray-600">{trend.month}</span>
                    <span className="text-xs font-medium">{trend.total}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center space-x-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm text-gray-600">Total Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-600">Email</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-sm text-gray-600">SMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm text-gray-600">Calls</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Channel Performance
              </CardTitle>
              <CardDescription>Performance by communication channel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-green-500' : 
                        index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <span className="font-medium">{channel.channel}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{channel.messages} msgs</span>
                      <span className="text-green-600">{channel.delivery}</span>
                      <span className="text-blue-600">{channel.read}</span>
                      <span className="text-purple-600">{channel.response}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performers and Customer Satisfaction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performers
              </CardTitle>
              <CardDescription>Best performing team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{performer.name}</p>
                        <p className="text-sm text-gray-600">{performer.messages} messages</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{performer.satisfaction}</p>
                      <p className="text-xs text-gray-600">{performer.response}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Customer Satisfaction
              </CardTitle>
              <CardDescription>Rating distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerSatisfaction.map((rating, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rating.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: rating.percentage }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12">{rating.count}</span>
                    <span className="text-sm text-gray-600 w-8">{rating.percentage}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Peak Hours Analysis
            </CardTitle>
            <CardDescription>Communication volume by hour of day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-1">
              {peakHours.map((hour, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(hour.volume / 50) * 200}px` }}>
                    <div className="w-full h-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"></div>
                  </div>
                  <span className="text-xs text-gray-600">{hour.hour}</span>
                  <span className="text-xs font-medium">{hour.volume}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary and Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">High Delivery Rate</p>
                    <p className="text-sm text-gray-600">95% delivery rate shows excellent system performance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Response Time Improvement</p>
                    <p className="text-sm text-gray-600">Average response time can be reduced by 0.5 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Growing Volume</p>
                    <p className="text-sm text-gray-600">Communication volume increased by 12% this month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">Optimize Peak Hours</p>
                  <p className="text-sm text-blue-700">Add more staff during 10 AM - 2 PM peak hours</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-900">Improve Response Time</p>
                  <p className="text-sm text-green-700">Implement automated responses for common queries</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="font-medium text-purple-900">Channel Optimization</p>
                  <p className="text-sm text-purple-700">Focus on SMS channel which has 90% read rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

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

  
  const handleDownloadclassNameh4w4Export = () => {
    console.log('<Download className="h-4 w-4" />
                  Export clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                  Export functionality
  };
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

  
  const handleRefreshCwclassNameh4w4Refresh = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                  Refresh clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                  Refresh functionality
  };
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

  
  const handleRefreshCwclassNameh4w4Refresh = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                  Refresh clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                  Refresh functionality
  };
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
                <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleRefreshCwclassNameh4w4Refresh}>
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.totalMessages}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.deliveryRate}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Read Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.readRate}</p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.responseRate}</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8% from last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Average Response</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.averageResponse}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-0.3h from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.customerSatisfaction}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+0.2 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Communication Volume</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.communicationVolume}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+15 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Peak Hours</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.peakHours}</p>
                <div className="mt-2 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600">Most active time</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Communication Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Communication Trends
              </CardTitle>
              <CardDescription>Message volume over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between space-x-2">
                {communicationTrends.slice(-6).map((trend, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(trend.total / 300) * 200}px` }}>
                      <div className="w-full h-full bg-blue-500 rounded-t"></div>
                    </div>
                    <span className="text-xs text-gray-600">{trend.month}</span>
                    <span className="text-xs font-medium">{trend.total}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center space-x-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm text-gray-600">Total Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-600">Email</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-sm text-gray-600">SMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm text-gray-600">Calls</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Channel Performance
              </CardTitle>
              <CardDescription>Performance by communication channel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-green-500' : 
                        index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <span className="font-medium">{channel.channel}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{channel.messages} msgs</span>
                      <span className="text-green-600">{channel.delivery}</span>
                      <span className="text-blue-600">{channel.read}</span>
                      <span className="text-purple-600">{channel.response}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performers and Customer Satisfaction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performers
              </CardTitle>
              <CardDescription>Best performing team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{performer.name}</p>
                        <p className="text-sm text-gray-600">{performer.messages} messages</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{performer.satisfaction}</p>
                      <p className="text-xs text-gray-600">{performer.response}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Customer Satisfaction
              </CardTitle>
              <CardDescription>Rating distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerSatisfaction.map((rating, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rating.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: rating.percentage }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12">{rating.count}</span>
                    <span className="text-sm text-gray-600 w-8">{rating.percentage}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Peak Hours Analysis
            </CardTitle>
            <CardDescription>Communication volume by hour of day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-1">
              {peakHours.map((hour, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(hour.volume / 50) * 200}px` }}>
                    <div className="w-full h-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"></div>
                  </div>
                  <span className="text-xs text-gray-600">{hour.hour}</span>
                  <span className="text-xs font-medium">{hour.volume}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary and Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">High Delivery Rate</p>
                    <p className="text-sm text-gray-600">95% delivery rate shows excellent system performance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Response Time Improvement</p>
                    <p className="text-sm text-gray-600">Average response time can be reduced by 0.5 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Growing Volume</p>
                    <p className="text-sm text-gray-600">Communication volume increased by 12% this month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">Optimize Peak Hours</p>
                  <p className="text-sm text-blue-700">Add more staff during 10 AM - 2 PM peak hours</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-900">Improve Response Time</p>
                  <p className="text-sm text-green-700">Implement automated responses for common queries</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="font-medium text-purple-900">Channel Optimization</p>
                  <p className="text-sm text-purple-700">Focus on SMS channel which has 90% read rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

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

  
  const handleDownloadclassNameh4w4Export = () => {
    console.log('<Download className="h-4 w-4" />
                  Export clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                  Export functionality
  };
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
                <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleRefreshCwclassNameh4w4Refresh}>
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </Button>
                <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleDownloadclassNameh4w4Export}>
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.totalMessages}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.deliveryRate}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Read Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.readRate}</p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.responseRate}</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8% from last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Average Response</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.averageResponse}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-0.3h from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.customerSatisfaction}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+0.2 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Communication Volume</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.communicationVolume}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+15 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Peak Hours</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.peakHours}</p>
                <div className="mt-2 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600">Most active time</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Communication Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Communication Trends
              </CardTitle>
              <CardDescription>Message volume over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between space-x-2">
                {communicationTrends.slice(-6).map((trend, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(trend.total / 300) * 200}px` }}>
                      <div className="w-full h-full bg-blue-500 rounded-t"></div>
                    </div>
                    <span className="text-xs text-gray-600">{trend.month}</span>
                    <span className="text-xs font-medium">{trend.total}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center space-x-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm text-gray-600">Total Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-600">Email</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-sm text-gray-600">SMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm text-gray-600">Calls</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Channel Performance
              </CardTitle>
              <CardDescription>Performance by communication channel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-green-500' : 
                        index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <span className="font-medium">{channel.channel}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{channel.messages} msgs</span>
                      <span className="text-green-600">{channel.delivery}</span>
                      <span className="text-blue-600">{channel.read}</span>
                      <span className="text-purple-600">{channel.response}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performers and Customer Satisfaction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performers
              </CardTitle>
              <CardDescription>Best performing team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{performer.name}</p>
                        <p className="text-sm text-gray-600">{performer.messages} messages</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{performer.satisfaction}</p>
                      <p className="text-xs text-gray-600">{performer.response}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Customer Satisfaction
              </CardTitle>
              <CardDescription>Rating distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerSatisfaction.map((rating, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rating.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: rating.percentage }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12">{rating.count}</span>
                    <span className="text-sm text-gray-600 w-8">{rating.percentage}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Peak Hours Analysis
            </CardTitle>
            <CardDescription>Communication volume by hour of day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-1">
              {peakHours.map((hour, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(hour.volume / 50) * 200}px` }}>
                    <div className="w-full h-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"></div>
                  </div>
                  <span className="text-xs text-gray-600">{hour.hour}</span>
                  <span className="text-xs font-medium">{hour.volume}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary and Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">High Delivery Rate</p>
                    <p className="text-sm text-gray-600">95% delivery rate shows excellent system performance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Response Time Improvement</p>
                    <p className="text-sm text-gray-600">Average response time can be reduced by 0.5 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Growing Volume</p>
                    <p className="text-sm text-gray-600">Communication volume increased by 12% this month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">Optimize Peak Hours</p>
                  <p className="text-sm text-blue-700">Add more staff during 10 AM - 2 PM peak hours</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-900">Improve Response Time</p>
                  <p className="text-sm text-green-700">Implement automated responses for common queries</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="font-medium text-purple-900">Channel Optimization</p>
                  <p className="text-sm text-purple-700">Focus on SMS channel which has 90% read rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.totalMessages}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.deliveryRate}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Read Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.readRate}</p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.responseRate}</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8% from last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Average Response</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.averageResponse}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-0.3h from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.customerSatisfaction}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+0.2 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Communication Volume</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.communicationVolume}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+15 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Peak Hours</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.peakHours}</p>
                <div className="mt-2 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600">Most active time</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Communication Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Communication Trends
              </CardTitle>
              <CardDescription>Message volume over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between space-x-2">
                {communicationTrends.slice(-6).map((trend, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(trend.total / 300) * 200}px` }}>
                      <div className="w-full h-full bg-blue-500 rounded-t"></div>
                    </div>
                    <span className="text-xs text-gray-600">{trend.month}</span>
                    <span className="text-xs font-medium">{trend.total}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center space-x-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm text-gray-600">Total Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-600">Email</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-sm text-gray-600">SMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm text-gray-600">Calls</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Channel Performance
              </CardTitle>
              <CardDescription>Performance by communication channel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-green-500' : 
                        index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <span className="font-medium">{channel.channel}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{channel.messages} msgs</span>
                      <span className="text-green-600">{channel.delivery}</span>
                      <span className="text-blue-600">{channel.read}</span>
                      <span className="text-purple-600">{channel.response}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performers and Customer Satisfaction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performers
              </CardTitle>
              <CardDescription>Best performing team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{performer.name}</p>
                        <p className="text-sm text-gray-600">{performer.messages} messages</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{performer.satisfaction}</p>
                      <p className="text-xs text-gray-600">{performer.response}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Customer Satisfaction
              </CardTitle>
              <CardDescription>Rating distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerSatisfaction.map((rating, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rating.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: rating.percentage }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12">{rating.count}</span>
                    <span className="text-sm text-gray-600 w-8">{rating.percentage}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Peak Hours Analysis
            </CardTitle>
            <CardDescription>Communication volume by hour of day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-1">
              {peakHours.map((hour, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(hour.volume / 50) * 200}px` }}>
                    <div className="w-full h-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"></div>
                  </div>
                  <span className="text-xs text-gray-600">{hour.hour}</span>
                  <span className="text-xs font-medium">{hour.volume}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary and Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">High Delivery Rate</p>
                    <p className="text-sm text-gray-600">95% delivery rate shows excellent system performance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Response Time Improvement</p>
                    <p className="text-sm text-gray-600">Average response time can be reduced by 0.5 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Growing Volume</p>
                    <p className="text-sm text-gray-600">Communication volume increased by 12% this month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">Optimize Peak Hours</p>
                  <p className="text-sm text-blue-700">Add more staff during 10 AM - 2 PM peak hours</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-900">Improve Response Time</p>
                  <p className="text-sm text-green-700">Implement automated responses for common queries</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="font-medium text-purple-900">Channel Optimization</p>
                  <p className="text-sm text-purple-700">Focus on SMS channel which has 90% read rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

                <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleDownloadclassNameh4w4Export}>
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.totalMessages}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.deliveryRate}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Read Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.readRate}</p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.responseRate}</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8% from last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Average Response</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.averageResponse}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-0.3h from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.customerSatisfaction}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+0.2 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Communication Volume</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.communicationVolume}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+15 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Peak Hours</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.peakHours}</p>
                <div className="mt-2 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600">Most active time</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Communication Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Communication Trends
              </CardTitle>
              <CardDescription>Message volume over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between space-x-2">
                {communicationTrends.slice(-6).map((trend, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(trend.total / 300) * 200}px` }}>
                      <div className="w-full h-full bg-blue-500 rounded-t"></div>
                    </div>
                    <span className="text-xs text-gray-600">{trend.month}</span>
                    <span className="text-xs font-medium">{trend.total}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center space-x-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm text-gray-600">Total Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-600">Email</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-sm text-gray-600">SMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm text-gray-600">Calls</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Channel Performance
              </CardTitle>
              <CardDescription>Performance by communication channel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-green-500' : 
                        index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <span className="font-medium">{channel.channel}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{channel.messages} msgs</span>
                      <span className="text-green-600">{channel.delivery}</span>
                      <span className="text-blue-600">{channel.read}</span>
                      <span className="text-purple-600">{channel.response}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performers and Customer Satisfaction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performers
              </CardTitle>
              <CardDescription>Best performing team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{performer.name}</p>
                        <p className="text-sm text-gray-600">{performer.messages} messages</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{performer.satisfaction}</p>
                      <p className="text-xs text-gray-600">{performer.response}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Customer Satisfaction
              </CardTitle>
              <CardDescription>Rating distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerSatisfaction.map((rating, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rating.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: rating.percentage }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12">{rating.count}</span>
                    <span className="text-sm text-gray-600 w-8">{rating.percentage}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Peak Hours Analysis
            </CardTitle>
            <CardDescription>Communication volume by hour of day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-1">
              {peakHours.map((hour, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(hour.volume / 50) * 200}px` }}>
                    <div className="w-full h-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"></div>
                  </div>
                  <span className="text-xs text-gray-600">{hour.hour}</span>
                  <span className="text-xs font-medium">{hour.volume}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary and Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">High Delivery Rate</p>
                    <p className="text-sm text-gray-600">95% delivery rate shows excellent system performance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Response Time Improvement</p>
                    <p className="text-sm text-gray-600">Average response time can be reduced by 0.5 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Growing Volume</p>
                    <p className="text-sm text-gray-600">Communication volume increased by 12% this month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">Optimize Peak Hours</p>
                  <p className="text-sm text-blue-700">Add more staff during 10 AM - 2 PM peak hours</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-900">Improve Response Time</p>
                  <p className="text-sm text-green-700">Implement automated responses for common queries</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="font-medium text-purple-900">Channel Optimization</p>
                  <p className="text-sm text-purple-700">Focus on SMS channel which has 90% read rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.totalMessages}</p>
                </div>
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+12% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Delivery Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.deliveryRate}</p>
                </div>
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Read Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.readRate}</p>
                </div>
                <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Eye className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+5% from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Response Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analyticsStats.responseRate}</p>
                </div>
                <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+8% from last month</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Average Response</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.averageResponse}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-sm text-red-600">-0.3h from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Customer Satisfaction</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.customerSatisfaction}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+0.2 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Communication Volume</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.communicationVolume}</p>
                <div className="mt-2 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-sm text-green-600">+15 from last month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600">Peak Hours</p>
                <p className="text-2xl font-bold text-gray-900">{analyticsStats.peakHours}</p>
                <div className="mt-2 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm text-blue-600">Most active time</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts and Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Communication Trends Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Communication Trends
              </CardTitle>
              <CardDescription>Message volume over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end justify-between space-x-2">
                {communicationTrends.slice(-6).map((trend, index) => (
                  <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(trend.total / 300) * 200}px` }}>
                      <div className="w-full h-full bg-blue-500 rounded-t"></div>
                    </div>
                    <span className="text-xs text-gray-600">{trend.month}</span>
                    <span className="text-xs font-medium">{trend.total}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex justify-center space-x-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm text-gray-600">Total Messages</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-600">Email</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-sm text-gray-600">SMS</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded"></div>
                  <span className="text-sm text-gray-600">Calls</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Channel Performance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Channel Performance
              </CardTitle>
              <CardDescription>Performance by communication channel</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {channelPerformance.map((channel, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        index === 0 ? 'bg-blue-500' : 
                        index === 1 ? 'bg-green-500' : 
                        index === 2 ? 'bg-purple-500' : 'bg-orange-500'
                      }`}></div>
                      <span className="font-medium">{channel.channel}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">{channel.messages} msgs</span>
                      <span className="text-green-600">{channel.delivery}</span>
                      <span className="text-blue-600">{channel.read}</span>
                      <span className="text-purple-600">{channel.response}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Performers and Customer Satisfaction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Performers
              </CardTitle>
              <CardDescription>Best performing team members</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((performer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{performer.name}</p>
                        <p className="text-sm text-gray-600">{performer.messages} messages</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{performer.satisfaction}</p>
                      <p className="text-xs text-gray-600">{performer.response}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Satisfaction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Customer Satisfaction
              </CardTitle>
              <CardDescription>Rating distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerSatisfaction.map((rating, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < rating.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: rating.percentage }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium w-12">{rating.count}</span>
                    <span className="text-sm text-gray-600 w-8">{rating.percentage}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Peak Hours Chart */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Peak Hours Analysis
            </CardTitle>
            <CardDescription>Communication volume by hour of day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-1">
              {peakHours.map((hour, index) => (
                <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                  <div className="w-full bg-gray-200 rounded-t" style={{ height: `${(hour.volume / 50) * 200}px` }}>
                    <div className="w-full h-full bg-gradient-to-t from-blue-500 to-blue-300 rounded-t"></div>
                  </div>
                  <span className="text-xs text-gray-600">{hour.hour}</span>
                  <span className="text-xs font-medium">{hour.volume}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Summary and Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">High Delivery Rate</p>
                    <p className="text-sm text-gray-600">95% delivery rate shows excellent system performance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Response Time Improvement</p>
                    <p className="text-sm text-gray-600">Average response time can be reduced by 0.5 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Growing Volume</p>
                    <p className="text-sm text-gray-600">Communication volume increased by 12% this month</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-medium text-blue-900">Optimize Peak Hours</p>
                  <p className="text-sm text-blue-700">Add more staff during 10 AM - 2 PM peak hours</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="font-medium text-green-900">Improve Response Time</p>
                  <p className="text-sm text-green-700">Implement automated responses for common queries</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="font-medium text-purple-900">Channel Optimization</p>
                  <p className="text-sm text-purple-700">Focus on SMS channel which has 90% read rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
