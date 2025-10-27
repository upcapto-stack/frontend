'use client'

import { useState, useEffect } from 'react'
import { Brain, TrendingUp, AlertTriangle, Lightbulb, Target, Zap, BarChart3, Users, DollarSign, Package, Clock, CheckCircle, ArrowUpRight, ArrowDownRight, Activity, User, Check, User as UserIcon, Users as UsersIcon, Package as PackageIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Activity as ActivityIcon, Clock as ClockIcon, Target as TargetIcon, Zap as ZapIcon, Check as CheckIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

interface BusinessInsight {
  id: string
  type: 'opportunity' | 'risk' | 'optimization' | 'prediction'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  confidence: number
  action: string
  value?: string
  trend?: 'up' | 'down' | 'stable'
  icon: React.ComponentType<any>
  color: string
}

interface AIPrediction {
  metric: string
  current: number
  predicted: number
  confidence: number
  timeframe: string
  recommendation: string
}

export default function BusinessBrain() {
  const [insights, setInsights] = useState<BusinessInsight[]>([])
  const [predictions, setPredictions] = useState<AIPrediction[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  // AI-generated business insights
  const generateInsights = async () => {
    setIsAnalyzing(true)
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const mockInsights: BusinessInsight[] = [
      {
        id: '1',
        type: 'opportunity',
        title: 'Revenue Growth Opportunity',
        description: 'Customer acquisition rate increased 23% this month. Consider scaling marketing budget by 15% to capitalize on this trend.',
        impact: 'high',
        confidence: 87,
        action: 'Increase marketing spend',
        value: '₹2.4L potential revenue',
        trend: 'up',
        icon: TrendingUp,
        color: 'text-green-400'
      },
      {
        id: '2',
        type: 'risk',
        title: 'Inventory Alert',
        description: '3 products showing declining sales velocity. Risk of overstocking identified.',
        impact: 'medium',
        confidence: 92,
        action: 'Review inventory levels',
        value: '₹45K at risk',
        trend: 'down',
        icon: AlertTriangle,
        color: 'text-orange-400'
      },
      {
        id: '3',
        type: 'optimization',
        title: 'Process Efficiency',
        description: 'Order processing time can be reduced by 30% through automation. Current average: 2.5 hours.',
        impact: 'high',
        confidence: 78,
        action: 'Implement automation',
        value: 'Save 15 hours/week',
        trend: 'stable',
        icon: Zap,
        color: 'text-blue-400'
      },
      {
        id: '4',
        type: 'prediction',
        title: 'Seasonal Demand Forecast',
        description: 'Based on historical data, sunglasses sales will increase 45% in next 30 days. Prepare inventory accordingly.',
        impact: 'high',
        confidence: 85,
        action: 'Stock up on sunglasses',
        value: '₹1.2L additional revenue',
        trend: 'up',
        icon: Target,
        color: 'text-purple-400'
      }
    ]

    const mockPredictions: AIPrediction[] = [
      {
        metric: 'Monthly Revenue',
        current: 2400000,
        predicted: 2850000,
        confidence: 89,
        timeframe: 'Next 30 days',
        recommendation: 'Optimize pricing strategy for high-margin products'
      },
      {
        metric: 'Customer Acquisition',
        current: 1250,
        predicted: 1450,
        confidence: 76,
        timeframe: 'Next 30 days',
        recommendation: 'Scale digital marketing campaigns'
      },
      {
        metric: 'Inventory Turnover',
        current: 4.2,
        predicted: 5.1,
        confidence: 82,
        timeframe: 'Next 30 days',
        recommendation: 'Implement dynamic pricing for slow-moving items'
      }
    ]

    setInsights(mockInsights)
    setPredictions(mockPredictions)
    setLastUpdated(new Date())
    setIsAnalyzing(false)
  }

  useEffect(() => {
    generateInsights()
    // Auto-refresh every 5 minutes
    const interval = setInterval(generateInsights, 300000)
    return () => clearInterval(interval)
  }, [])

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'opportunity': return TrendingUp
      case 'risk': return AlertTriangle
      case 'optimization': return Zap
      case 'prediction': return Target
      default: return Lightbulb
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Business Brain</h1>
            <p className="text-gray-200">AI-powered business intelligence</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-200">
            Last updated: {lastUpdated.toLocaleTimeString()}
          </div>
          <button
            onClick={generateInsights}
            disabled={isAnalyzing}
            className={cn(
              "px-4 py-2 rounded-lg font-medium transition-all",
              isAnalyzing
                ? "bg-gray-400 cursor-not-allowed text-white"
                : "bg-gradient-to-r from-purple-600 to-blue-600 hover:shadow-lg text-white"
            )}
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2 inline-block"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Brain className="h-4 w-4 mr-2 inline" />
                Refresh Analysis
              </>
            )}
          </button>
        </div>
      </div>

      {/* AI Predictions */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Target className="h-6 w-6 text-purple-400" />
          <h2 className="text-xl font-bold text-white">AI Predictions</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {predictions.map((prediction, index) => (
            <div key={index} className="bg-white/5 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-white">{prediction.metric}</h3>
                <div className="flex items-center space-x-1">
                  <ArrowUpRight className="h-4 w-4 text-green-400" />
                  <span className="text-sm font-medium text-green-400">
                    {((prediction.predicted - prediction.current) / prediction.current * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-200">Current:</span>
                  <span className="font-medium text-white">
                    {prediction.metric.includes('Revenue') ? `₹${(prediction.current / 100000).toFixed(1)}L` : prediction.current}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-200">Predicted:</span>
                  <span className="font-medium text-white">
                    {prediction.metric.includes('Revenue') ? `₹${(prediction.predicted / 100000).toFixed(1)}L` : prediction.predicted}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-200">Confidence:</span>
                  <span className="font-medium text-white">{prediction.confidence}%</span>
                </div>
                <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                  <p className="text-xs text-blue-700 dark:text-blue-300">{prediction.recommendation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Business Insights */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg border border-white/20 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Lightbulb className="h-6 w-6 text-yellow-600" />
          <h2 className="text-xl font-bold text-white">AI Business Insights</h2>
        </div>
        <div className="space-y-4">
          {insights.map((insight) => {
            const IconComponent = insight.icon
            return (
              <div key={insight.id} className="border border-white/20 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center",
                    insight.type === 'opportunity' && "bg-green-100 dark:bg-green-900/20",
                    insight.type === 'risk' && "bg-red-100 dark:bg-red-900/20",
                    insight.type === 'optimization' && "bg-blue-100 dark:bg-blue-900/20",
                    insight.type === 'prediction' && "bg-purple-100 dark:bg-purple-900/20"
                  )}>
                    <IconComponent className={cn("h-5 w-5", insight.color)} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-white">{insight.title}</h3>
                      <span className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium",
                        getImpactColor(insight.impact)
                      )}>
                        {insight.impact.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-200">
                        {insight.confidence}% confidence
                      </span>
                    </div>
                    <p className="text-gray-200 mb-3">{insight.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <span className="text-sm font-medium text-white">
                          Action: {insight.action}
                        </span>
                        {insight.value && (
                          <span className="text-sm text-green-400 dark:text-green-400 font-medium">
                            {insight.value}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        {insight.trend === 'up' && <ArrowUpRight className="h-4 w-4 text-green-400" />}
                        {insight.trend === 'down' && <ArrowDownRight className="h-4 w-4 text-red-400" />}
                        {insight.trend === 'stable' && <Activity className="h-4 w-4 text-gray-300" />}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">AI-Powered Actions</h3>
          <Zap className="h-5 w-5" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <BarChart3 className="h-6 w-6 mb-2" />
            <p className="font-medium">Generate Report</p>
            <p className="text-sm opacity-80">AI insights</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <Users className="h-6 w-6 mb-2" />
            <p className="font-medium">Customer Analysis</p>
            <p className="text-sm opacity-80">Behavior insights</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <Package className="h-6 w-6 mb-2" />
            <p className="font-medium">Inventory Optimization</p>
            <p className="text-sm opacity-80">Smart restocking</p>
          </button>
          <button className="bg-white/20 hover:bg-white/30 rounded-lg p-4 text-left transition-colors">
            <DollarSign className="h-6 w-6 mb-2" />
            <p className="font-medium">Revenue Forecast</p>
            <p className="text-sm opacity-80">Predictive analytics</p>
          </button>
        </div>
      </div>
    </div>
  )
}
