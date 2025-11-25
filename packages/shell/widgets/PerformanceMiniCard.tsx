/**
 * Performance Mini Card Widget - Enhanced (Mockup Style)
 * Performance score with visual meter
 */

'use client'

import { useState, useEffect } from 'react'
import { Award, TrendingUp, Target } from 'lucide-react'
import { workforceApi } from '@/lib/api/workforceApi'
import type { User } from '@/lib/rbac'

interface PerformanceMiniCardProps {
  user: User
}

export default function PerformanceMiniCard({ user }: PerformanceMiniCardProps) {
  const [performance, setPerformance] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPerformance = async () => {
      try {
        const result = await workforceApi.getPerformance(user.id)
        if (result.success) {
          setPerformance(result.data)
        }
      } catch (error) {
        console.error('Error loading performance:', error)
      } finally {
        setLoading(false)
      }
    }

    loadPerformance()

    // Simulate real-time updates (like mockup)
    const interval = setInterval(() => {
      setPerformance((prev: any) => {
        if (!prev) return prev
        // Small random variation
        const change = Math.random() > 0.5 ? 1 : -1
        const newScore = Math.max(40, Math.min(100, (prev.currentScore || 78) + change))
        return { ...prev, currentScore: newScore }
      })
    }, 30000) // Every 30 seconds

    return () => clearInterval(interval)
  }, [user.id])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!performance) {
    return (
      <div className="text-center py-8">
        <Award className="h-12 w-12 text-gray-300 mx-auto mb-2" />
        <p className="text-sm text-gray-500 dark:text-gray-400">No performance data</p>
      </div>
    )
  }

  const score = Math.round(performance.currentScore || 78)
  const scoreColor = score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'
  const meterColor = score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-yellow-500' : 'bg-red-500'

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Performance Score</p>
          <div className={`text-3xl font-bold ${scoreColor}`}>
            {score}%
          </div>
        </div>
        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-full">
          <Award className="h-6 w-6 text-blue-600 dark:text-blue-400" />
        </div>
      </div>

      {/* Progress Meter */}
      <div className="space-y-2">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${meterColor}`}
            style={{ width: `${score}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>Current Score</span>
          <span className="font-medium">{score}/100</span>
        </div>
      </div>

      {/* Goals */}
      {performance.goals && performance.goals.length > 0 && (
        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-3 w-3 text-gray-500 dark:text-gray-400" />
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Active Goals</p>
          </div>
          <div className="space-y-1">
            {performance.goals.slice(0, 2).map((goal: any) => (
              <div key={goal.id} className="text-xs text-gray-600 dark:text-gray-400">
                • {goal.title}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Trend Indicator */}
      <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 pt-2 border-t border-gray-200 dark:border-gray-700">
        <TrendingUp className="h-3 w-3" />
        <span>On track</span>
      </div>
    </div>
  )
}
