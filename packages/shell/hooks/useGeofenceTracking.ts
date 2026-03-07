'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { workforceApi } from '@/lib/api/workforceApi'
import type { GeofenceState } from '@/types/attendance'

interface UseGeofenceTrackingOptions {
  /** Only track when true (e.g., when employee is clocked in) */
  enabled: boolean
  /** Polling interval in milliseconds (default: 30000 = 30 seconds) */
  intervalMs?: number
  /** Callback when employee goes outside geofence (grace period started) */
  onWarning?: (minutesRemaining: number) => void
  /** Callback when grace period expires and auto-logout is triggered */
  onAutoLogout?: () => void
  /** Callback when employee returns within geofence */
  onBackWithinGeofence?: () => void
  /** Callback on location/tracking error */
  onError?: (error: string) => void
}

const DEFAULT_INTERVAL_MS = 30000 // 30 seconds

/**
 * Hook for tracking employee location and geofence status.
 * 
 * Features:
 * - Polls location every 30 seconds when enabled
 * - Detects when employee goes outside geofence
 * - Tracks grace period countdown
 * - Handles auto-logout when grace period expires
 * 
 * Usage:
 * ```tsx
 * const { isWithinGeofence, gracePeriodRemaining, isTracking, error } = useGeofenceTracking({
 *   enabled: isClockedIn,
 *   onWarning: (mins) => showToast(`Outside geofence! ${mins} minutes remaining`),
 *   onAutoLogout: () => refetchAttendanceStatus(),
 * })
 * ```
 */
export function useGeofenceTracking({
  enabled,
  intervalMs = DEFAULT_INTERVAL_MS,
  onWarning,
  onAutoLogout,
  onBackWithinGeofence,
  onError,
}: UseGeofenceTrackingOptions): GeofenceState {
  const [state, setState] = useState<GeofenceState>({
    isWithinGeofence: true,
    gracePeriodRemaining: null,
    lastChecked: null,
    error: null,
    isTracking: false,
  })

  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const wasOutsideRef = useRef(false)

  // Store callbacks in refs to avoid effect re-running when parent passes new inline functions
  const onWarningRef = useRef(onWarning)
  const onAutoLogoutRef = useRef(onAutoLogout)
  const onBackWithinGeofenceRef = useRef(onBackWithinGeofence)
  const onErrorRef = useRef(onError)
  onWarningRef.current = onWarning
  onAutoLogoutRef.current = onAutoLogout
  onBackWithinGeofenceRef.current = onBackWithinGeofence
  onErrorRef.current = onError

  const checkLocation = useCallback(async () => {
    // Skip if geolocation not available
    if (!navigator.geolocation) {
      const errorMsg = 'Geolocation not supported by browser'
      setState(prev => ({ ...prev, error: errorMsg, isTracking: false }))
      onErrorRef.current?.(errorMsg)
      return
    }

    setState(prev => ({ ...prev, isTracking: true }))

    try {
      // Get current GPS position
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0,
        })
      })

      const { latitude, longitude } = position.coords

      // Call backend to check geofence status
      const result = await workforceApi.trackLocation({ lat: latitude, lng: longitude })

      if (result.success && result.data) {
        const { action, withinGeofence, gracePeriodRemaining } = result.data

        // Update state
        setState({
          isWithinGeofence: withinGeofence,
          gracePeriodRemaining: gracePeriodRemaining ?? null,
          lastChecked: new Date(),
          error: null,
          isTracking: true,
        })

        // Handle different actions (use refs to avoid stale closure / re-render loop)
        if (action === 'warning' && gracePeriodRemaining != null) {
          wasOutsideRef.current = true
          onWarningRef.current?.(gracePeriodRemaining)
        } else if (action === 'logout') {
          wasOutsideRef.current = false
          onAutoLogoutRef.current?.()
        } else if (withinGeofence && wasOutsideRef.current) {
          wasOutsideRef.current = false
          onBackWithinGeofenceRef.current?.()
        }
      } else {
        setState(prev => ({
          ...prev,
          lastChecked: new Date(),
          error: result.error || 'Failed to track location',
        }))
      }
    } catch (error: unknown) {
      let errorMsg = 'Location tracking failed'
      if (error instanceof GeolocationPositionError) {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMsg = 'Location permission denied. Please enable location access.'
            break
          case error.POSITION_UNAVAILABLE:
            errorMsg = 'Location unavailable. Please check GPS settings.'
            break
          case error.TIMEOUT:
            errorMsg = 'Location request timed out. Please try again.'
            break
        }
      } else if (error instanceof Error) {
        errorMsg = error.message
      }
      setState(prev => ({
        ...prev,
        error: errorMsg,
        lastChecked: new Date(),
      }))
      onErrorRef.current?.(errorMsg)
    }
  }, []) // No dependencies - callbacks read from refs

  useEffect(() => {
    if (!enabled) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      setState(prev => ({ ...prev, isTracking: false }))
      wasOutsideRef.current = false
      return
    }

    checkLocation()
    intervalRef.current = setInterval(checkLocation, intervalMs)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [enabled, intervalMs, checkLocation])

  return state
}

/**
 * Simple hook to just get current location once
 */
export function useCurrentLocation() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported')
      return null
    }

    setLoading(true)
    setError(null)

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
        })
      })

      const loc = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      }
      setLocation(loc)
      setLoading(false)
      return loc
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to get location'
      setError(msg)
      setLoading(false)
      return null
    }
  }, [])

  return { location, loading, error, getLocation }
}
