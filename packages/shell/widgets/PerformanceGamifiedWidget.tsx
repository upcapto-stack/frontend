/**
 * Performance Gamified Widget
 * Highly gamified performance widget with levels, XP, badges, and achievements
 */

'use client'

import { useState, useEffect } from 'react'
import { Award, TrendingUp, Target, Star, Trophy, Zap, Medal, Crown, Flame, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { workforceApi } from '@/lib/api/workforceApi'
import type { User } from '@/lib/rbac'

interface PerformanceGamifiedWidgetProps {
  user: User
}

interface PerformanceData {
  currentScore: number
  level: number
  xp: number
  xpToNextLevel: number
  rank: number
  teamSize: number
  tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND'
  badges: Array<{
    id: string
    name: string
    icon: string
    unlocked: boolean
  }>
  streak: number
  goals: Array<{
    id: string
    title: string
    status: string
  }>
}

// Calculate level from score
function calculateLevel(score: number): { level: number; xp: number; xpToNextLevel: number } {
  // Level formula: Every 10 points = 1 level, with XP system
  const baseLevel = Math.floor(score / 10)
  const level = Math.max(1, baseLevel)
  const xp = (score % 10) * 10 // XP out of 100 for current level
  const xpToNextLevel = 100 - xp
  return { level, xp, xpToNextLevel }
}

// Get tier from score
function getTier(score: number): PerformanceData['tier'] {
  if (score >= 90) return 'DIAMOND'
  if (score >= 80) return 'PLATINUM'
  if (score >= 70) return 'GOLD'
  if (score >= 60) return 'SILVER'
  return 'BRONZE'
}

// Get tier color
function getTierColor(tier: PerformanceData['tier']) {
  switch (tier) {
    case 'DIAMOND':
      return {
        bg: 'from-cyan-500 to-blue-600',
        text: 'text-cyan-600',
        border: 'border-cyan-500',
        badge: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200'
      }
    case 'PLATINUM':
      return {
        bg: 'from-gray-400 to-gray-600',
        text: 'text-gray-600',
        border: 'border-gray-500',
        badge: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
      }
    case 'GOLD':
      return {
        bg: 'from-yellow-400 to-yellow-600',
        text: 'text-yellow-600',
        border: 'border-yellow-500',
        badge: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      }
    case 'SILVER':
      return {
        bg: 'from-gray-300 to-gray-500',
        text: 'text-gray-600',
        border: 'border-gray-400',
        badge: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
      }
    default:
      return {
        bg: 'from-orange-400 to-orange-600',
        text: 'text-orange-600',
        border: 'border-orange-500',
        badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      }
  }
}

export default function PerformanceGamifiedWidget({ user }: PerformanceGamifiedWidgetProps) {
  const [performance, setPerformance] = useState<PerformanceData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPerformance = async () => {
      try {
        console.log('PerformanceGamifiedWidget - Loading performance for user:', user.id)
        const result = await workforceApi.getPerformance(user.id)
        console.log('PerformanceGamifiedWidget - API result:', result)
        console.log('PerformanceGamifiedWidget - result.success:', result?.success)
        console.log('PerformanceGamifiedWidget - result.data:', result?.data)
        
        // Check if result exists and has data
        if (result && result.success !== false) {
          const data = result.data || result
          
          // Handle both 0-100 scale and 0-5 scale
          let score = data.currentScore || data.score || 78
          
          // If score is less than 10, assume it's out of 5 and convert to 0-100
          if (score < 10) {
            score = (score / 5) * 100
          }
          
          score = Math.round(score)
          const { level, xp, xpToNextLevel } = calculateLevel(score)
          const tier = getTier(score)
          
          console.log('PerformanceGamifiedWidget - Processed data:', { score, level, tier, data })
          
          setPerformance({
            currentScore: score,
            level,
            xp,
            xpToNextLevel,
            rank: data.rank || 5,
            teamSize: data.teamSize || 50,
            tier,
            badges: [
              { id: '1', name: 'Early Bird', icon: '🌅', unlocked: true },
              { id: '2', name: 'Task Master', icon: '✅', unlocked: true },
              { id: '3', name: 'Team Player', icon: '👥', unlocked: score >= 70 },
              { id: '4', name: 'Perfectionist', icon: '💎', unlocked: score >= 90 },
              { id: '5', name: 'Streak King', icon: '🔥', unlocked: false }
            ],
            streak: 7,
            goals: data.goals || []
          })
        } else {
          console.warn('PerformanceGamifiedWidget - No performance data received. Result:', result)
          // Set default performance data if API fails
          const defaultScore = 78
          const { level, xp, xpToNextLevel } = calculateLevel(defaultScore)
          const tier = getTier(defaultScore)
          
          setPerformance({
            currentScore: defaultScore,
            level,
            xp,
            xpToNextLevel,
            rank: 5,
            teamSize: 50,
            tier,
            badges: [
              { id: '1', name: 'Early Bird', icon: '🌅', unlocked: true },
              { id: '2', name: 'Task Master', icon: '✅', unlocked: true },
              { id: '3', name: 'Team Player', icon: '👥', unlocked: defaultScore >= 70 },
              { id: '4', name: 'Perfectionist', icon: '💎', unlocked: defaultScore >= 90 },
              { id: '5', name: 'Streak King', icon: '🔥', unlocked: false }
            ],
            streak: 7,
            goals: []
          })
        }
      } catch (error) {
        console.error('PerformanceGamifiedWidget - Error loading performance:', error)
        // Set default performance data on error
        const defaultScore = 78
        const { level, xp, xpToNextLevel } = calculateLevel(defaultScore)
        const tier = getTier(defaultScore)
        
        setPerformance({
          currentScore: defaultScore,
          level,
          xp,
          xpToNextLevel,
          rank: 5,
          teamSize: 50,
          tier,
          badges: [
            { id: '1', name: 'Early Bird', icon: '🌅', unlocked: true },
            { id: '2', name: 'Task Master', icon: '✅', unlocked: true },
            { id: '3', name: 'Team Player', icon: '👥', unlocked: defaultScore >= 70 },
            { id: '4', name: 'Perfectionist', icon: '💎', unlocked: defaultScore >= 90 },
            { id: '5', name: 'Streak King', icon: '🔥', unlocked: false }
          ],
          streak: 7,
          goals: []
        })
      } finally {
        setLoading(false)
      }
    }

    loadPerformance()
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

  const tierColors = getTierColor(performance.tier)
  const rankPercentile = Math.round(((performance.teamSize - performance.rank + 1) / performance.teamSize) * 100)
  const unlockedBadges = performance.badges.filter(b => b.unlocked)

  return (
    <div className="space-y-4 w-full h-full flex flex-col">
      {/* Main Performance Card with Gradient */}
      <div className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${tierColors.bg} p-4 sm:p-6 text-white shadow-lg flex-shrink-0`}>
        {/* Sparkle Effect */}
        <div className="absolute top-2 right-2">
          <Sparkles className="h-5 w-5 text-white/50 animate-pulse" />
        </div>
        
        {/* Header */}
        <div className="flex items-start justify-between mb-3 sm:mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Crown className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
              <span className="text-xs sm:text-sm font-medium opacity-90 truncate">Level {performance.level}</span>
            </div>
            <div className="text-3xl sm:text-4xl font-bold">{performance.currentScore}</div>
            <div className="text-xs sm:text-sm opacity-80">Performance Score</div>
          </div>
          
          {/* Tier Badge */}
          <div className={`px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30`}>
            <div className="flex items-center gap-1">
              {performance.tier === 'DIAMOND' && <Medal className="h-4 w-4" />}
              {performance.tier === 'PLATINUM' && <Star className="h-4 w-4" />}
              {performance.tier === 'GOLD' && <Trophy className="h-4 w-4" />}
              {performance.tier === 'SILVER' && <Award className="h-4 w-4" />}
              {performance.tier === 'BRONZE' && <Medal className="h-4 w-4" />}
              <span className="text-xs font-semibold">{performance.tier}</span>
            </div>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="mb-3 sm:mb-4">
          <div className="flex items-center justify-between text-xs mb-2 opacity-90 gap-2">
            <span className="flex items-center gap-1 flex-shrink-0">
              <Zap className="h-3 w-3" />
              <span className="hidden sm:inline">XP: </span>{performance.xp}/100
            </span>
            <span className="text-xs truncate">{performance.xpToNextLevel} XP to L{performance.level + 1}</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-white rounded-full transition-all duration-500 shadow-lg"
              style={{ width: `${performance.xp}%` }}
            />
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-1.5 sm:p-2 text-center border border-white/20">
            <div className="text-base sm:text-lg font-bold">#{performance.rank}</div>
            <div className="text-xs opacity-80 truncate">Rank</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-1.5 sm:p-2 text-center border border-white/20">
            <div className="flex items-center justify-center gap-1 text-base sm:text-lg font-bold">
              <Flame className="h-3 w-3 sm:h-4 sm:w-4 text-orange-300 flex-shrink-0" />
              {performance.streak}
            </div>
            <div className="text-xs opacity-80 truncate">Streak</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-1.5 sm:p-2 text-center border border-white/20">
            <div className="text-base sm:text-lg font-bold">{rankPercentile}%</div>
            <div className="text-xs opacity-80 truncate">Top</div>
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-3 sm:p-4 border border-purple-200 dark:border-purple-800 flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Medal className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            <span className="text-sm font-semibold text-gray-900 dark:text-white">Achievements</span>
          </div>
          <Badge variant="outline" className="text-xs">
            {unlockedBadges.length}/{performance.badges.length}
          </Badge>
        </div>
        <div className="flex gap-2 flex-wrap">
          {performance.badges.map((badge) => (
            <div
              key={badge.id}
              className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs border ${
                badge.unlocked
                  ? 'bg-white dark:bg-gray-800 border-purple-300 dark:border-purple-700 text-gray-900 dark:text-white'
                  : 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-400 dark:text-gray-600 opacity-50'
              }`}
              title={badge.name}
            >
              <span>{badge.icon}</span>
              <span className="hidden sm:inline">{badge.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Goals Section */}
      {performance.goals && performance.goals.length > 0 && (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-3 sm:p-4 border border-blue-200 dark:border-blue-800 flex-shrink-0">
          <div className="flex items-center gap-2 mb-3">
            <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-semibold text-gray-900 dark:text-white">Active Goals</span>
          </div>
          <div className="space-y-2">
            {performance.goals.slice(0, 2).map((goal) => (
              <div
                key={goal.id}
                className="flex items-center gap-2 p-2 bg-white dark:bg-gray-800 rounded-lg border border-blue-200 dark:border-blue-700"
              >
                <div className={`h-2 w-2 rounded-full ${
                  goal.status === 'completed' ? 'bg-green-500' :
                  goal.status === 'in_progress' ? 'bg-yellow-500' :
                  'bg-gray-300'
                }`} />
                <span className="text-xs text-gray-700 dark:text-gray-300 flex-1">{goal.title}</span>
                {goal.status === 'completed' && (
                  <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Trend Indicator */}
      <div className="flex items-center justify-between p-2 sm:p-3 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg border border-green-200 dark:border-green-800 flex-shrink-0">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
          <span className="text-xs font-medium text-green-700 dark:text-green-300">On Track</span>
        </div>
        <span className="text-xs text-green-600 dark:text-green-400">
          {performance.currentScore >= 80 ? 'Excellent!' : performance.currentScore >= 60 ? 'Keep Going!' : 'You Got This!'}
        </span>
      </div>
    </div>
  )
}

