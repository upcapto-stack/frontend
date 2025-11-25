/**
 * Active Timer Widget - Enhanced (Mockup Style)
 * Start/pause/stop timer with better UI matching mockup
 */

'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Play, Square, Pause, Timer, Clock } from 'lucide-react'
import { useWorkforceSocket } from '@/hooks/useWorkforceSocket'
import { workforceApi } from '@/lib/api/workforceApi'
import type { User } from '@/lib/rbac'

interface ActiveTimerWidgetProps {
  user: User
}

interface TimeEntry {
  id: string
  startTime: string
  endTime?: string
  duration: number
  status: 'running' | 'completed' | 'paused'
  taskId?: string
  projectName?: string
}

export default function ActiveTimerWidget({ user }: ActiveTimerWidgetProps) {
  const [activeTimer, setActiveTimer] = useState<TimeEntry | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  const { socket, isConnected } = useWorkforceSocket({
    events: ['time_tracking.started', 'time_tracking.stopped', 'time_tracking.paused']
  })

  // Load active timer
  useEffect(() => {
    const loadTimer = async () => {
      try {
        const today = new Date().toISOString().split('T')[0]
        const result = await workforceApi.getTimeEntries(user.id, today)
        if (result.success && result.data) {
          const running = result.data.find((e: TimeEntry) => e.status === 'running')
          setActiveTimer(running || null)
        }
      } catch (error) {
        console.error('Error loading timer:', error)
      } finally {
        setLoading(false)
      }
    }

    loadTimer()
  }, [user.id])

  // Update elapsed time every second
  useEffect(() => {
    if (!activeTimer || activeTimer.status !== 'running') {
      setElapsed(0)
      return
    }

    const interval = setInterval(() => {
      const start = new Date(activeTimer.startTime).getTime()
      const now = Date.now()
      setElapsed(Math.floor((now - start) / 1000)) // seconds
    }, 1000)

    return () => clearInterval(interval)
  }, [activeTimer])

  // Listen to WebSocket events
  useEffect(() => {
    if (!socket || !isConnected) return

    const handleStarted = (data: any) => {
      if (data.employeeId === user.id) {
        setActiveTimer({
          id: data.timerId || data.id,
          startTime: data.startTime,
          status: 'running',
          duration: 0,
          taskId: data.taskId,
          projectName: data.projectName
        })
      }
    }

    const handleStopped = (data: any) => {
      if (data.employeeId === user.id && activeTimer?.id === (data.timerId || data.id)) {
        setActiveTimer(null)
        setElapsed(0)
      }
    }

    socket.on('time_tracking.started', handleStarted)
    socket.on('time_tracking.stopped', handleStopped)

    return () => {
      socket.off('time_tracking.started', handleStarted)
      socket.off('time_tracking.stopped', handleStopped)
    }
  }, [socket, isConnected, user.id, activeTimer?.id])

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`
    }
    return `${minutes}m ${secs}s`
  }

  const handleStart = async () => {
    setActionLoading(true)
    try {
      const result = await workforceApi.startTimer(user.id)
      if (result.success) {
        setActiveTimer(result.data)
      }
    } catch (error) {
      console.error('Error starting timer:', error)
    } finally {
      setActionLoading(false)
    }
  }

  const handleStop = async () => {
    if (!activeTimer) return
    setActionLoading(true)
    try {
      const result = await workforceApi.stopTimer(activeTimer.id)
      if (result.success) {
        setActiveTimer(null)
        setElapsed(0)
      }
    } catch (error) {
      console.error('Error stopping timer:', error)
    } finally {
      setActionLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Active Timer</p>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {activeTimer ? formatDuration(elapsed) : '-'}
          </div>
          {activeTimer?.projectName && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Task: {activeTimer.projectName}
            </p>
          )}
          {activeTimer?.taskId && (
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-0.5">
              ID: {activeTimer.taskId}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          {activeTimer ? (
            <Button
              onClick={handleStop}
              disabled={actionLoading}
              variant="outline"
              size="sm"
              className="bg-red-50 hover:bg-red-100 text-red-700 border-red-200 dark:bg-red-900/20 dark:hover:bg-red-900/30 dark:text-red-400 dark:border-red-800"
            >
              <Square className="h-4 w-4 mr-2" />
              {actionLoading ? 'Stopping...' : 'Stop'}
            </Button>
          ) : (
            <Button
              onClick={handleStart}
              disabled={actionLoading}
              size="sm"
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Play className="h-4 w-4 mr-2" />
              {actionLoading ? 'Starting...' : 'Start Manual'}
            </Button>
          )}
        </div>
      </div>

      {!activeTimer && (
        <div className="text-center py-4">
          <Timer className="h-12 w-12 text-gray-300 mx-auto mb-2" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No active timer</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            Start a timer to track your work time
          </p>
        </div>
      )}

      {isConnected && (
        <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400 pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>Live</span>
        </div>
      )}
    </div>
  )
}
