'use client'

import { useEffect, useState } from 'react'
import { AlertTriangle, MapPin, X } from 'lucide-react'

interface GeofenceWarningProps {
  /** Minutes remaining in grace period */
  minutesRemaining: number
  /** Callback to dismiss the warning */
  onDismiss?: () => void
  /** Whether the warning can be dismissed */
  dismissible?: boolean
}

/**
 * Floating warning component that appears when employee goes outside geofence.
 * Shows countdown timer for grace period.
 * 
 * Features:
 * - Animated pulse effect for urgency
 * - Real-time countdown display
 * - Auto-updates every second
 * - Optional dismiss button
 */
export function GeofenceWarning({ 
  minutesRemaining, 
  onDismiss,
  dismissible = false 
}: GeofenceWarningProps) {
  const [displayMinutes, setDisplayMinutes] = useState(minutesRemaining)
  const [displaySeconds, setDisplaySeconds] = useState(0)

  // Countdown timer effect
  useEffect(() => {
    setDisplayMinutes(Math.floor(minutesRemaining))
    setDisplaySeconds(Math.round((minutesRemaining % 1) * 60))

    const interval = setInterval(() => {
      setDisplaySeconds(prev => {
        if (prev <= 0) {
          setDisplayMinutes(m => Math.max(0, m - 1))
          return 59
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [minutesRemaining])

  // Determine urgency level for styling
  const isUrgent = displayMinutes < 3
  const isCritical = displayMinutes < 1

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm animate-in slide-in-from-right-5 duration-300">
      <div 
        className={`
          p-4 rounded-lg shadow-xl border-2
          ${isCritical 
            ? 'bg-red-600 border-red-700 animate-pulse' 
            : isUrgent 
              ? 'bg-amber-500 border-amber-600 animate-pulse'
              : 'bg-amber-500 border-amber-600'
          }
          text-white
        `}
      >
        {/* Dismiss button */}
        {dismissible && onDismiss && (
          <button 
            onClick={onDismiss}
            className="absolute top-2 right-2 p-1 hover:bg-white/20 rounded-full transition-colors"
            aria-label="Dismiss warning"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <div className="flex items-start gap-3">
          <div className={`
            p-2 rounded-full 
            ${isCritical ? 'bg-red-700' : 'bg-amber-600'}
          `}>
            <AlertTriangle className="h-6 w-6 flex-shrink-0" />
          </div>
          
          <div className="flex-1 pr-4">
            <h4 className="font-bold text-lg">
              {isCritical ? 'Clock Out Imminent!' : 'Outside Work Area'}
            </h4>
            
            <p className="text-sm mt-1 opacity-90">
              {isCritical 
                ? 'You will be automatically clocked out!'
                : 'You are outside your designated work location.'
              }
            </p>

            {/* Countdown Timer */}
            <div className="mt-3 flex items-center gap-3">
              <div className={`
                px-3 py-2 rounded-lg font-mono text-2xl font-bold
                ${isCritical ? 'bg-red-800' : 'bg-amber-600'}
              `}>
                {String(displayMinutes).padStart(2, '0')}:{String(displaySeconds).padStart(2, '0')}
              </div>
              <div className="text-sm">
                <div className="font-medium">Time Remaining</div>
                <div className="opacity-75 text-xs">to return to work area</div>
              </div>
            </div>

            {/* Location hint */}
            <div className="mt-3 flex items-center gap-2 text-sm opacity-75">
              <MapPin className="h-4 w-4" />
              <span>Please return to your assigned location</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Simplified inline geofence status indicator
 * For use in headers or smaller spaces
 */
export function GeofenceStatusBadge({ 
  isWithinGeofence, 
  gracePeriodRemaining 
}: { 
  isWithinGeofence: boolean
  gracePeriodRemaining: number | null 
}) {
  if (isWithinGeofence) {
    return (
      <div className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
        <div className="w-2 h-2 rounded-full bg-green-500" />
        <span>Within geofence</span>
      </div>
    )
  }

  if (gracePeriodRemaining != null) {
    const isUrgent = gracePeriodRemaining < 3
    return (
      <div className={`
        flex items-center gap-1.5 text-xs
        ${isUrgent ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}
      `}>
        <div className={`w-2 h-2 rounded-full animate-pulse ${isUrgent ? 'bg-red-500' : 'bg-amber-500'}`} />
        <span>Outside - {gracePeriodRemaining}m left</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
      <div className="w-2 h-2 rounded-full bg-amber-500" />
      <span>Outside geofence</span>
    </div>
  )
}
