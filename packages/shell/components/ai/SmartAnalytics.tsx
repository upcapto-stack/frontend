'use client'

import { useState, useEffect } from 'react'
import { Brain, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Target, Zap, BarChart3, PieChart, Activity, DollarSign, Users, Package, Clock, ArrowUpRight, ArrowDownRight, Lightbulb, Eye, Download, User, Check, Eye as EyeIcon, Download as DownloadIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, PieChart as PieChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Target as TargetIcon, Zap as ZapIcon, Check as CheckIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

interface SmartMetric {
  id: string
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative' | 'neutral'
  trend: 'up' | 'down' | 'stable'
  aiInsight: string
  recommendation: string
  confidence: number
  icon: React.ComponentType<any>
  color: string
}

interface AITrend {
  metric: string
  current: number
  previous: number
  prediction: number
  confidence: number
  insight: string
  action: string
}

export default function SmartAnalytics() {
  const [metrics, setMetrics] = useState<SmartMetric[]>([])
  const [trends, setTrends] = useState<AITrend[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d')

  const generateSmartMetrics = async () => {
    setIsAnalyzing(true)
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const mockMetrics: SmartMetric[] = [
      {
        id: '1',
        title: 'Revenue Intelligence',
        value: '₹2.4 Cr',
        change: '+18.2%',
        changeType: 'positive',
        trend: 'up',
        aiInsight: 'Revenue growth accelerating due to increased customer acquisition and higher average order value.',
        recommendation: 'Consider expanding marketing budget by 20% to capitalize on current momentum.',
        confidence: 89,
        icon: DollarSign,
        color: 'text-green-400'
      },
      {
        id: '2',
        title: 'Customer Behavior',
        value: '1,234',
        change: '+12.5%',
        changeType: 'positive',
        trend: 'up',
        aiInsight: 'Customer retention rate improved by 8% this month. New customer acquisition cost decreased by 15%.',
        recommendation: 'Focus on retention campaigns for high-value customers.',
        confidence: 92,
        icon: Users,
        color: 'text-blue-400'
      },
      {
        id: '3',
        title: 'Inventory Optimization',
        value: '8,456',
        change: '-2.3%',
        changeType: 'negative',
        trend: 'down',
        aiInsight: '3 products showing declining velocity. Risk of overstocking identified in sunglasses category.',
        recommendation: 'Implement dynamic pricing for slow-moving items and reduce reorder quantities.',
        confidence: 85,
        icon: Package,
        color: 'text-orange-400'
      },
      {
        id: '4',
        title: 'Operational Efficiency',
        value: '87.3%',
        change: '+5.1%',
        changeType: 'positive',
        trend: 'up',
        aiInsight: 'Order processing time reduced by 30% through automation. Employee productivity increased significantly.',
        recommendation: 'Scale automation to other processes for maximum efficiency gains.',
        confidence: 94,
        icon: Activity,
        color: 'text-purple-400'
      }
    ]

    const mockTrends: AITrend[] = [
      {
        metric: 'Revenue Growth',
        current: 2400000,
        previous: 2030000,
        prediction: 2850000,
        confidence: 89,
        insight: 'Revenue growth is accelerating due to seasonal trends and improved customer acquisition.',
        action: 'Scale marketing efforts and optimize pricing strategy.'
      },
      {
        metric: 'Customer Acquisition Cost',
        current: 450,
        previous: 520,
        prediction: 380,
        confidence: 76,
        insight: 'CAC is decreasing due to improved conversion rates and organic growth.',
        action: 'Increase marketing budget allocation to high-performing channels.'
      },
      {
        metric: 'Inventory Turnover',
        current: 4.2,
        previous: 3.8,
        prediction: 5.1,
        confidence: 82,
        insight: 'Inventory velocity is improving, indicating better demand forecasting.',
        action: 'Optimize stock levels based on predicted demand patterns.'
      }
    ]

    setMetrics(mockMetrics)
    setTrends(mockTrends)
    setIsAnalyzing(false)
  }

  useEffect(() => {
    generateSmartMetrics()
  }, [selectedTimeframe])

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return ArrowUpRight
      case 'down': return ArrowDownRight
      default: return Activity
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-400'
      case 'down': return 'text-red-400'
      default: return 'text-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Smart Analytics</h1>
            <p className="text-gray-200">AI-powered business intelligence</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="px-3 py-2 border border-white/30 rounded-lg bg-white/20 text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button
            onClick={generateSmartMetrics}
            disabled={isAnalyzing}
            className={cn(
              "px-4 py-2 rounded-lg font-medium transition-all flex items-center space-x-2",
              isAnalyzing
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg text-white"
            )}
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Brain className="h-4 w-4" />
                <span>Refresh AI Analysis</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Smart Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const TrendIcon = getTrendIcon(metric.trend)
          return (
            <div key={metric.id} className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-white/5">
                  <metric.icon className={`h-6 w-6 ${metric.color}`} />
                </div>
                <div className="flex items-center space-x-1">
                  <TrendIcon className={cn("h-4 w-4", getTrendColor(metric.trend))} />
                  <span className={cn(
                    "text-sm font-medium",
                    metric.changeType === 'positive' && "text-green-400",
                    metric.changeType === 'negative' && "text-red-400",
                    metric.changeType === 'neutral' && "text-gray-200"
                  )}>
                    {metric.change}
                  </span>
                </div>
              </div>
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-white mb-1">
                  {metric.value}
                </h3>
                <p className="text-sm text-gray-200 mb-2">
                  {metric.title}
                </p>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-200">
                    {metric.confidence}% confidence
                  </span>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-xs">
                  <p className="text-blue-700 dark:text-blue-300 font-medium">AI Insight:</p>
                  <p className="text-blue-400 dark:text-blue-400">{metric.aiInsight}</p>
                </div>
                <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded text-xs">
                  <p className="text-green-700 dark:text-green-300 font-medium">Recommendation:</p>
                  <p className="text-green-400 dark:text-green-400">{metric.recommendation}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* AI Trend Analysis */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="h-6 w-6 text-purple-400" />
          <h2 className="text-xl font-bold text-white">AI Trend Analysis</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trends.map((trend, index) => (
            <div key={index} className="bg-white/5 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-white">{trend.metric}</h3>
                <div className="flex items-center space-x-1">
                  <ArrowUpRight className="h-4 w-4 text-green-400" />
                  <span className="text-sm font-medium text-green-400">
                    {((trend.prediction - trend.current) / trend.current * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-200">Current:</span>
                  <span className="font-medium text-white">
                    {trend.metric.includes('Revenue') ? `₹${(trend.current / 100000).toFixed(1)}L` : trend.current}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-200">Previous:</span>
                  <span className="font-medium text-white">
                    {trend.metric.includes('Revenue') ? `₹${(trend.previous / 100000).toFixed(1)}L` : trend.previous}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-200">Predicted:</span>
                  <span className="font-medium text-white">
                    {trend.metric.includes('Revenue') ? `₹${(trend.prediction / 100000).toFixed(1)}L` : trend.prediction}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-200">Confidence:</span>
                  <span className="font-medium text-white">{trend.confidence}%</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                  <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">AI Insight:</p>
                  <p className="text-xs text-blue-400 dark:text-blue-400">{trend.insight}</p>
                </div>
                <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded">
                  <p className="text-xs text-green-700 dark:text-green-300 font-medium">Recommended Action:</p>
                  <p className="text-xs text-green-400 dark:text-green-400">{trend.action}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI-Powered Actions */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">AI-Powered Business Actions</h3>
          <Zap className="h-6 w-6" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <Brain className="h-6 w-6 mb-2" />
            <p className="font-medium">Generate Insights</p>
            <p className="text-sm opacity-80">AI analysis</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <Target className="h-6 w-6 mb-2" />
            <p className="font-medium">Predict Trends</p>
            <p className="text-sm opacity-80">Forecasting</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <Lightbulb className="h-6 w-6 mb-2" />
            <p className="font-medium">Smart Recommendations</p>
            <p className="text-sm opacity-80">AI suggestions</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <Download className="h-6 w-6 mb-2" />
            <p className="font-medium">Export Report</p>
            <p className="text-sm opacity-80">AI insights</p>
          </button>
        </div>
      </div>
    </div>
  )
}
