'use client'

export const dynamic = 'force-dynamic'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { BookOpen, Users, TrendingUp, Award, ArrowLeft } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { trainingApiRequest } from '@/lib/config/training-api-config'
import { handleBackToShell } from '@/lib/navigation-helpers'

import { useAuthStore, usePermissions } from '@etelios/shared'
import { getNavTierForUser } from '@etelios/shared/lib/hrms-nav-access'

const TRAINING_SELF_VIEW_CODES = ['training:self', 'my_training', 'lms:self']
const TRAINING_TEAM_VIEW_CODES = ['training:manage', 'hr:training', 'lms:admin']

interface DashboardStats {
  assignedLessons: number
  activeTrainees: number
  avgCompletionRate: number
  certificatesIssued: number
}

interface RecentActivity {
  id: string
  type: string
  title: string
  timestamp: string
  user?: string
}

interface StoreLeaderboard {
  store: string
  completionRate: number
}

function TrainerDashboardContent() {
  const searchParams = useSearchParams() ?? new URLSearchParams()
  const viewParam = searchParams?.get('view')
  const { hasAny } = usePermissions()
  const authUserForTier = useAuthStore((s) => s.user)
  const navTier = getNavTierForUser(authUserForTier ?? null)
  const trainingIsManagerLike =
    hasAny(TRAINING_TEAM_VIEW_CODES) ||
    navTier === 'manager' ||
    navTier === 'hr' ||
    navTier === 'admin'
  const [stats, setStats] = useState<DashboardStats>({
    assignedLessons: 0,
    activeTrainees: 0,
    avgCompletionRate: 0,
    certificatesIssued: 0
  })
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
  const [leaderboard, setLeaderboard] = useState<StoreLeaderboard[]>([])
  const [loading, setLoading] = useState(true)

  const isEmployee =
    viewParam === 'employee' ||
    hasAny(TRAINING_SELF_VIEW_CODES) ||
    (navTier === 'employee' && !trainingIsManagerLike)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch dashboard stats
      const statsData = await trainingApiRequest<DashboardStats>('/stats')
      if (statsData) {
        setStats(statsData)
      }

      // Fetch recent activity
      const activityData = await trainingApiRequest<RecentActivity[]>('/activity')
      if (activityData && Array.isArray(activityData)) {
        setRecentActivity(activityData)
      }

      // Fetch leaderboard
      const leaderData = await trainingApiRequest<StoreLeaderboard[]>('/leaderboard')
      if (leaderData && Array.isArray(leaderData)) {
        setLeaderboard(leaderData)
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Employee View - Standalone
  if (isEmployee) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto p-3 sm:p-4 lg:p-6 space-y-4 sm:space-y-6">
          {/* Back Button */}
          <div className="mb-4">
            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-2"
              onClick={() => handleBackToShell('hrms_referrer')}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>

      {/* Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {/* Assigned Lessons */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Assigned Lessons
            </CardTitle>
            <div className="w-12 h-12 bg-[#0062FF] bg-opacity-10 rounded-xl flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-[#0062FF]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {loading ? '...' : stats.assignedLessons}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Total lessons assigned
            </p>
          </CardContent>
        </Card>

        {/* Active Trainees */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Active Trainees
            </CardTitle>
            <div className="w-12 h-12 bg-[#FFC107] bg-opacity-10 rounded-xl flex items-center justify-center">
              <Users className="h-6 w-6 text-[#FFC107]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {loading ? '...' : stats.activeTrainees}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Users in progress
            </p>
          </CardContent>
        </Card>

        {/* Avg Completion Rate */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Avg Completion Rate
            </CardTitle>
            <div className="w-12 h-12 bg-[#4CAF50] bg-opacity-10 rounded-xl flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-[#4CAF50]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {loading ? '...' : `${stats.avgCompletionRate}%`}
            </div>
            <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-[#4CAF50] h-2 rounded-full transition-all duration-500"
                style={{ width: `${stats.avgCompletionRate}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Certificates Issued */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Certificates Issued
            </CardTitle>
            <div className="w-12 h-12 bg-[#FF5722] bg-opacity-10 rounded-xl flex items-center justify-center">
              <Award className="h-6 w-6 text-[#FF5722]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {loading ? '...' : stats.certificatesIssued}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Total certifications
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Completion Funnel */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Completion Funnel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Assigned</span>
                  <span className="font-semibold text-gray-900 dark:text-white">1000</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div className="bg-[#0062FF] h-3 rounded-full" style={{ width: '100%' }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Watched</span>
                  <span className="font-semibold text-gray-900 dark:text-white">750</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div className="bg-[#FFC107] h-3 rounded-full" style={{ width: '75%' }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Quiz Passed</span>
                  <span className="font-semibold text-gray-900 dark:text-white">600</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div className="bg-[#4CAF50] h-3 rounded-full" style={{ width: '60%' }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Certified</span>
                  <span className="font-semibold text-gray-900 dark:text-white">500</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div className="bg-[#FF5722] h-3 rounded-full" style={{ width: '50%' }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leaderboard */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
              Top 5 Stores by Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {loading ? (
                <div className="text-center py-8 text-gray-500">Loading...</div>
              ) : leaderboard.length > 0 ? (
                leaderboard.map((store, index) => (
                  <div key={store.store} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#0062FF] rounded-lg flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{store.store}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900 dark:text-white">{store.completionRate}%</div>
                      <div className="w-24 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mt-1">
                        <div
                          className="bg-[#4CAF50] h-2 rounded-full transition-all duration-500"
                          style={{ width: `${store.completionRate}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">No data available</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {loading ? (
              <div className="text-center py-8 text-gray-500">Loading...</div>
            ) : recentActivity.length > 0 ? (
              recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <div className="w-10 h-10 bg-[#0062FF] bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen className="h-5 w-5 text-[#0062FF]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">{activity.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {activity.type} {activity.user && `by ${activity.user}`} • {activity.timestamp}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">No recent activity</div>
            )}
          </div>
        </CardContent>
      </Card>
        </div>
      </div>
    )
  }

  // Admin View - With AppLayout (if needed)
  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-4 sm:space-y-6 max-w-full overflow-x-hidden">
      {/* Back Button */}
      <div className="mb-4">
        <Link href="/">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to HR Dashboard
          </Button>
        </Link>
      </div>

      {/* Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {/* Assigned Lessons */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Assigned Lessons
            </CardTitle>
            <div className="w-12 h-12 bg-[#0062FF] bg-opacity-10 rounded-xl flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-[#0062FF]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {loading ? '...' : stats.assignedLessons}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Total lessons assigned
            </p>
          </CardContent>
        </Card>

        {/* Active Trainees */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Active Trainees
            </CardTitle>
            <div className="w-12 h-12 bg-green-500 bg-opacity-10 rounded-xl flex items-center justify-center">
              <Users className="h-6 w-6 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {loading ? '...' : stats.activeTrainees}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Currently training
            </p>
          </CardContent>
        </Card>

        {/* Average Completion Rate */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Avg Completion Rate
            </CardTitle>
            <div className="w-12 h-12 bg-purple-500 bg-opacity-10 rounded-xl flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-purple-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {loading ? '...' : `${stats.avgCompletionRate}%`}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Overall completion
            </p>
          </CardContent>
        </Card>

        {/* Certificates Issued */}
        <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Certificates Issued
            </CardTitle>
            <div className="w-12 h-12 bg-yellow-500 bg-opacity-10 rounded-xl flex items-center justify-center">
              <Award className="h-6 w-6 text-yellow-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {loading ? '...' : stats.certificatesIssued}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Total certificates
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Store Leaderboard */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
            Store Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading...</div>
          ) : leaderboard.length > 0 ? (
            <div className="space-y-3">
              {leaderboard.map((store, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                      index === 0 ? 'bg-yellow-500' :
                      index === 1 ? 'bg-gray-400' :
                      index === 2 ? 'bg-orange-600' :
                      'bg-gray-300 dark:bg-gray-600'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{store.store}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {store.completionRate}% completion
                      </p>
                    </div>
                  </div>
                  <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${store.completionRate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">No leaderboard data</div>
          )}
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading...</div>
          ) : recentActivity.length > 0 ? (
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <BookOpen className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">{activity.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {activity.type} {activity.user && `by ${activity.user}`} • {activity.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">No recent activity</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default function TrainerDashboard() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    }>
      <TrainerDashboardContent />
    </Suspense>
  )
}
