/**
 * Widget Configuration Hook
 * Manages widget layout and visibility with localStorage persistence
 * Falls back to tenant-level config from API if available
 */

'use client'

import { useState, useEffect, useCallback } from 'react'
import type { ShellWidgetConfig } from '@/core/api/shellTenantWidgetConfigReadsApi'
import { useShellTenantWidgetConfigQuery } from '@/hooks/useShellTenantWidgetConfigQuery'
import type { Layouts } from 'react-grid-layout'

type WidgetConfig = ShellWidgetConfig

interface UseWidgetConfigReturn {
  config: WidgetConfig
  updateLayout: (layouts: Layouts) => void
  toggleWidgetVisibility: (widgetId: string) => void
  updateWidgetSettings: (widgetId: string, settings: Record<string, unknown>) => void
  resetLayout: () => void
  loading: boolean
}

const DEFAULT_CONFIG: WidgetConfig = {
  layouts: {},
  hiddenWidgets: [],
  widgetSettings: {},
}

const STORAGE_KEY_PREFIX = 'widget_config_'

export function useWidgetConfig(userId: string, role: string): UseWidgetConfigReturn {
  const storageKey = `${STORAGE_KEY_PREFIX}${userId}_${role}`
  const [config, setConfig] = useState<WidgetConfig>(DEFAULT_CONFIG)
  const [bootstrapped, setBootstrapped] = useState(false)
  const [hasLocal, setHasLocal] = useState(false)

  const tenantId =
    typeof window !== 'undefined' ? (localStorage.getItem('tenantId') || userId || '').trim() : ''

  const remoteEnabled = bootstrapped && !hasLocal && !!tenantId

  const remoteQuery = useShellTenantWidgetConfigQuery(tenantId, remoteEnabled)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const parsed = JSON.parse(stored) as WidgetConfig
        setConfig(parsed)
        setHasLocal(true)
      } else {
        setHasLocal(false)
      }
    } catch {
      setHasLocal(false)
    }
    setBootstrapped(true)
  }, [storageKey])

  useEffect(() => {
    if (!bootstrapped || hasLocal) return
    if (remoteQuery.isLoading) return
    const next = remoteQuery.data ?? DEFAULT_CONFIG
    setConfig(next)
    if (remoteQuery.data) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(remoteQuery.data))
      } catch {
        /* ignore */
      }
    }
  }, [bootstrapped, hasLocal, remoteQuery.isLoading, remoteQuery.data, storageKey])

  const loading = !bootstrapped || (!hasLocal && remoteQuery.isPending)

  const updateLayout = useCallback(
    (layouts: Layouts) => {
      setConfig((prev) => {
        const updated = { ...prev, layouts }
        localStorage.setItem(storageKey, JSON.stringify(updated))
        return updated
      })
    },
    [storageKey]
  )

  const toggleWidgetVisibility = useCallback(
    (widgetId: string) => {
      setConfig((prev) => {
        const hiddenWidgets = prev.hiddenWidgets.includes(widgetId)
          ? prev.hiddenWidgets.filter((id) => id !== widgetId)
          : [...prev.hiddenWidgets, widgetId]

        const updated = { ...prev, hiddenWidgets }
        localStorage.setItem(storageKey, JSON.stringify(updated))
        return updated
      })
    },
    [storageKey]
  )

  const updateWidgetSettings = useCallback(
    (widgetId: string, settings: Record<string, unknown>) => {
      setConfig((prev) => {
        const widgetSettings = { ...prev.widgetSettings, [widgetId]: settings }
        const updated = { ...prev, widgetSettings }
        localStorage.setItem(storageKey, JSON.stringify(updated))
        return updated
      })
    },
    [storageKey]
  )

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
    loading,
  }
}
