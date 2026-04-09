/**
 * Widget Configuration Hook
 * Manages widget layout and visibility with localStorage persistence
 * Falls back to tenant-level config from API if available
 * 
 * Backend Contract:
 * - GET /api/tenants/{id}/widget-config - Returns tenant-level widget configuration
 */

'use client'

import { useState, useEffect, useCallback } from 'react'
import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'
import { Layouts } from 'react-grid-layout'

interface WidgetConfig {
  layouts: Layouts
  hiddenWidgets: string[]
  widgetSettings: Record<string, any>
}

interface UseWidgetConfigReturn {
  config: WidgetConfig
  updateLayout: (layouts: Layouts) => void
  toggleWidgetVisibility: (widgetId: string) => void
  updateWidgetSettings: (widgetId: string, settings: any) => void
  resetLayout: () => void
  loading: boolean
}

const DEFAULT_CONFIG: WidgetConfig = {
  layouts: {},
  hiddenWidgets: [],
  widgetSettings: {}
}

const STORAGE_KEY_PREFIX = 'widget_config_'

export function useWidgetConfig(userId: string, role: string): UseWidgetConfigReturn {
  const storageKey = `${STORAGE_KEY_PREFIX}${userId}_${role}`
  const [config, setConfig] = useState<WidgetConfig>(DEFAULT_CONFIG)
  const [loading, setLoading] = useState(true)

  // Load config from localStorage or API
  useEffect(() => {
    const loadConfig = async () => {
      try {
        // Try localStorage first
        const stored = localStorage.getItem(storageKey)
        if (stored) {
          const parsed = JSON.parse(stored)
          setConfig(parsed)
          setLoading(false)
          return
        }

        // Fallback to API (tenant-level config)
        try {
          const tenantId = localStorage.getItem('tenantId') || userId
          const response = await fetch(`/api/tenants/${tenantId}/widget-config`, {
            credentials: 'include',
            headers: { ...getBrowserApiHeaders() },
          })
          if (response.ok) {
            const apiConfig = await response.json()
            setConfig(apiConfig)
            // Save to localStorage for future use
            localStorage.setItem(storageKey, JSON.stringify(apiConfig))
          } else {
            // Use default config
            setConfig(DEFAULT_CONFIG)
          }
        } catch (apiError) {
          // API failed, use default config
          console.warn('Failed to load widget config from API, using defaults:', apiError)
          setConfig(DEFAULT_CONFIG)
        }
      } catch (error) {
        console.error('Error loading widget config:', error)
        setConfig(DEFAULT_CONFIG)
      } finally {
        setLoading(false)
      }
    }

    loadConfig()
  }, [userId, role, storageKey])

  // Update layout
  const updateLayout = useCallback((layouts: Layouts) => {
    setConfig(prev => {
      const updated = { ...prev, layouts }
      localStorage.setItem(storageKey, JSON.stringify(updated))
      return updated
    })
  }, [storageKey])

  // Toggle widget visibility
  const toggleWidgetVisibility = useCallback((widgetId: string) => {
    setConfig(prev => {
      const hiddenWidgets = prev.hiddenWidgets.includes(widgetId)
        ? prev.hiddenWidgets.filter(id => id !== widgetId)
        : [...prev.hiddenWidgets, widgetId]
      
      const updated = { ...prev, hiddenWidgets }
      localStorage.setItem(storageKey, JSON.stringify(updated))
      return updated
    })
  }, [storageKey])

  // Update widget settings
  const updateWidgetSettings = useCallback((widgetId: string, settings: any) => {
    setConfig(prev => {
      const widgetSettings = { ...prev.widgetSettings, [widgetId]: settings }
      const updated = { ...prev, widgetSettings }
      localStorage.setItem(storageKey, JSON.stringify(updated))
      return updated
    })
  }, [storageKey])

  // Reset layout to defaults
  const resetLayout = useCallback(() => {
    setConfig(DEFAULT_CONFIG)
    localStorage.removeItem(storageKey)
  }, [storageKey])

  return {
    config,
    updateLayout,
    toggleWidgetVisibility,
    updateWidgetSettings,
    resetLayout,
    loading
  }
}

