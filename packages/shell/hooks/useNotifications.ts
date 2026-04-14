'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Socket } from 'socket.io-client'
import { toast } from 'react-hot-toast'
import { getBrowserApiHeaders } from '@etelios/shared/lib/browser-api-headers'

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  category: 'order' | 'customer' | 'inventory' | 'system' | 'finance' | 'employee' | 'sales' | 'general'
  title: string
  message: string
  timestamp: string
  read: boolean
  actionable?: boolean
  actionLabel?: string
  actionUrl?: string
  metadata?: Record<string, any>
}

interface UseNotificationsOptions {
  socket: Socket | null
  enabled?: boolean
  showToasts?: boolean
  maxNotifications?: number
  /** Load & refresh from notification APIs (works when WebSocket is down) */
  syncFromApi?: boolean
}

/**
 * Primary inbox: always `/v1/notifications/me`.
 * Extra list/admin URLs caused empty UI for some tenants (403/404/non-JSON) — merge is opt-in.
 * - `NEXT_PUBLIC_NOTIFICATION_INBOX_MERGE_ALL=true` → also tries list + admin feeds
 * - `NEXT_PUBLIC_NOTIFICATION_INBOX_EXTRAS` → comma-separated paths
 */
function getInboxApiUrls(): string[] {
  const primary = '/api/v1/notifications/me?limit=50'
  const mergeAll = process.env.NEXT_PUBLIC_NOTIFICATION_INBOX_MERGE_ALL === 'true'
  const secondary = mergeAll
    ? ['/api/v1/notifications?limit=50', '/api/admin/notifications?limit=30']
    : []
  const extra =
    typeof process !== 'undefined' && process.env.NEXT_PUBLIC_NOTIFICATION_INBOX_EXTRAS
      ? process.env.NEXT_PUBLIC_NOTIFICATION_INBOX_EXTRAS.split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : []
  return [...new Set([primary, ...secondary, ...extra])]
}

async function fetchNotificationsFromUrl(url: string): Promise<Notification[]> {
  try {
    const res = await fetch(url, {
      credentials: 'include',
      headers: { ...getBrowserApiHeaders() },
    })
    if (!res.ok) return []
    const text = await res.text()
    if (!text.trim()) return []
    let json: unknown
    try {
      json = JSON.parse(text) as unknown
    } catch {
      return []
    }
    return normalizeApiNotifications(json)
  } catch {
    return []
  }
}

function mergeInboxDeduped(sources: Notification[][]): Notification[] {
  const byId = new Map<string, Notification>()
  for (const list of sources) {
    for (const n of list) {
      if (!byId.has(n.id)) {
        byId.set(n.id, n)
      }
    }
  }
  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )
}

function mapApiSeverityToType(raw: unknown): Notification['type'] {
  const s = String(raw ?? '').toLowerCase()
  if (s.includes('error') || s.includes('fail') || s.includes('critical')) return 'error'
  if (s.includes('warn')) return 'warning'
  if (s.includes('success')) return 'success'
  return 'info'
}

function mapApiCategory(raw: unknown): Notification['category'] {
  const s = String(raw ?? 'general').toLowerCase()
  if (s.includes('hr') || s.includes('employee') || s.includes('leave') || s.includes('attendance'))
    return 'employee'
  if (s.includes('sales') || s.includes('order') || s.includes('pos')) return 'sales'
  if (s.includes('inventory') || s.includes('stock') || s.includes('warehouse')) return 'inventory'
  if (s.includes('finance') || s.includes('payroll') || s.includes('invoice') || s.includes('ledger'))
    return 'finance'
  if (s.includes('customer') || s.includes('crm')) return 'customer'
  if (s.includes('system') || s.includes('jts') || s.includes('task') || s.includes('module'))
    return 'system'
  const allowed: Notification['category'][] = [
    'order',
    'customer',
    'inventory',
    'system',
    'finance',
    'employee',
    'sales',
    'general',
  ]
  return (allowed.includes(s as Notification['category']) ? s : 'general') as Notification['category']
}

function normalizeApiNotifications(payload: unknown): Notification[] {
  const rawList: unknown[] = (() => {
    if (Array.isArray(payload)) return payload
    if (!payload || typeof payload !== 'object') return []
    const p = payload as Record<string, unknown>
    if (Array.isArray(p.data)) return p.data
    if (Array.isArray(p.notifications)) return p.notifications
    if (Array.isArray(p.items)) return p.items
    if (Array.isArray(p.results)) return p.results
    if (Array.isArray(p.records)) return p.records
    if (Array.isArray(p.rows)) return p.rows
    const inner = p.data
    if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
      const d = inner as Record<string, unknown>
      if (Array.isArray(d.items)) return d.items
      if (Array.isArray(d.notifications)) return d.notifications
      if (Array.isArray(d.data)) return d.data
      if (Array.isArray(d.records)) return d.records
      if (Array.isArray(d.list)) return d.list
      const dd = d.data
      if (dd && typeof dd === 'object' && !Array.isArray(dd)) {
        const o = dd as Record<string, unknown>
        if (Array.isArray(o.items)) return o.items
        if (Array.isArray(o.notifications)) return o.notifications
      }
    }
    return []
  })()

  return rawList.map((raw, index) => {
    const r = raw as Record<string, unknown>
    const id = String(r.id ?? r._id ?? `api-${index}`)
    const ts =
      typeof r.createdAt === 'string'
        ? r.createdAt
        : typeof r.timestamp === 'string'
          ? r.timestamp
          : typeof r.updatedAt === 'string'
            ? r.updatedAt
            : new Date().toISOString()
    return {
      id,
      type: mapApiSeverityToType(r.type ?? r.severity ?? r.level),
      category: mapApiCategory(
        r.category ?? r.module ?? r.scope ?? r.channel ?? r.source ?? r.domain
      ),
      title: String(r.title ?? r.subject ?? 'Notification'),
      message: String(r.message ?? r.body ?? r.content ?? r.description ?? ''),
      timestamp: ts,
      read: Boolean(r.read ?? r.isRead ?? r.readAt),
      actionable: Boolean(
        r.actionUrl ??
          (typeof r.action === 'object' &&
            r.action !== null &&
            'url' in r.action &&
            typeof (r.action as { url?: string }).url === 'string')
      ),
      actionLabel: typeof r.actionLabel === 'string' ? r.actionLabel : undefined,
      actionUrl: typeof r.actionUrl === 'string' ? r.actionUrl : undefined,
      metadata: r,
    }
  })
}

interface UseNotificationsReturn {
  notifications: Notification[]
  unreadCount: number
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  deleteNotification: (id: string) => void
  clearAll: () => void
}

/**
 * Hook for managing real-time notifications via WebSocket
 */
export function useNotifications(options: UseNotificationsOptions): UseNotificationsReturn {
  const {
    socket,
    enabled = true,
    showToasts = true,
    maxNotifications = 100,
    syncFromApi = true,
  } = options

  const [notifications, setNotifications] = useState<Notification[]>([])
  const notificationsRef = useRef<Notification[]>([])
  const toastIdRef = useRef<string | null>(null)

  // Update ref when notifications change
  useEffect(() => {
    notificationsRef.current = notifications
  }, [notifications])

  // Add notification to state
  const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      read: false
    }

    setNotifications(prev => {
      const updated = [newNotification, ...prev]
      // Keep only maxNotifications
      return updated.slice(0, maxNotifications)
    })

    // Show toast notification
    if (showToasts) {
      const toastOptions = {
        duration: notification.type === 'error' ? 5000 : 4000,
        position: 'top-right' as const,
        icon: getNotificationIcon(notification.type)
      }

      switch (notification.type) {
        case 'success':
          toastIdRef.current = toast.success(notification.message, toastOptions)
          break
        case 'error':
          toastIdRef.current = toast.error(notification.message, toastOptions)
          break
        case 'warning':
          toastIdRef.current = toast(notification.message, {
            ...toastOptions,
            icon: '⚠️'
          })
          break
        case 'info':
        default:
          toastIdRef.current = toast(notification.message, toastOptions)
          break
      }
    }
  }, [showToasts, maxNotifications])

  // Mark notification as read
  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    )
    if (id.startsWith('notif_')) return
    void fetch(`/api/v1/notifications/${encodeURIComponent(id)}/read`, {
      method: 'PATCH',
      credentials: 'include',
      headers: { ...getBrowserApiHeaders() },
    }).catch(() => {
      /* ignore */
    })
  }, [])

  // Mark all notifications as read
  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
    void fetch('/api/v1/notifications/me/read-all', {
      method: 'PATCH',
      credentials: 'include',
      headers: { ...getBrowserApiHeaders() },
    }).catch(() => {
      /* ignore */
    })
  }, [])

  // Delete notification
  const deleteNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id))
  }, [])

  // Clear all notifications
  const clearAll = useCallback(() => {
    setNotifications([])
  }, [])

  // Get notification icon for toast
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return '✅'
      case 'error':
        return '❌'
      case 'warning':
        return '⚠️'
      case 'info':
      default:
        return 'ℹ️'
    }
  }

  // Poll notification inbox (real data when Socket.IO is unavailable)
  useEffect(() => {
    if (!enabled || !syncFromApi) return

    let cancelled = false
    const load = async () => {
      if (cancelled) return
      try {
        const urls = getInboxApiUrls()
        const batches = await Promise.all(
          urls.map((u) =>
            fetchNotificationsFromUrl(u).catch(() => [] as Notification[])
          )
        )
        if (cancelled) return
        const fromApi = mergeInboxDeduped(batches).slice(0, maxNotifications)
        setNotifications((prev) => {
          const realtime = prev.filter((n) => n.id.startsWith('notif_'))
          const merged = [...fromApi, ...realtime].sort(
            (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
          )
          return merged.slice(0, maxNotifications)
        })
      } catch {
        /* ignore */
      }
    }

    void load()
    const interval = window.setInterval(load, 120_000)
    return () => {
      cancelled = true
      window.clearInterval(interval)
    }
  }, [enabled, syncFromApi, maxNotifications])

  // Set up WebSocket event listeners
  useEffect(() => {
    if (!socket || !enabled || !socket.connected) {
      return
    }

    // General tenant notifications
    const handleTenantNotification = (data: any) => {
      addNotification({
        type: data.type || 'info',
        category: data.category || 'general',
        title: data.title || 'Notification',
        message: data.message || data.content || 'New notification',
        actionable: data.actionable || false,
        actionLabel: data.actionLabel,
        actionUrl: data.actionUrl,
        metadata: data.metadata
      })
    }

    // Employee-related notifications
    const handleEmployeeNotification = (data: any) => {
      addNotification({
        type: 'info',
        category: 'employee',
        title: data.title || 'Employee Update',
        message: data.message || `Employee ${data.action || 'updated'}`,
        actionable: true,
        actionLabel: 'View',
        actionUrl: data.url || '/hr/employees',
        metadata: data
      })
    }

    // Sales/Order notifications
    const handleSalesNotification = (data: any) => {
      addNotification({
        type: 'success',
        category: 'order',
        title: data.title || 'New Order',
        message: data.message || `Order #${data.orderId || 'N/A'} received`,
        actionable: true,
        actionLabel: 'View Order',
        actionUrl: data.url || `/sales/orders/${data.orderId}`,
        metadata: data
      })
    }

    // Inventory notifications
    const handleInventoryNotification = (data: any) => {
      const notificationType = data.alertType === 'low_stock' ? 'warning' : 
                               data.alertType === 'out_of_stock' ? 'error' : 'info'
      
      addNotification({
        type: notificationType,
        category: 'inventory',
        title: data.title || 'Inventory Alert',
        message: data.message || `Stock alert: ${data.productName || 'Product'}`,
        actionable: true,
        actionLabel: 'View Stock',
        actionUrl: data.url || '/inventory/stock',
        metadata: data
      })
    }

    // Financial notifications
    const handleFinancialNotification = (data: any) => {
      addNotification({
        type: data.type === 'payment_failed' ? 'error' : 'success',
        category: 'finance',
        title: data.title || 'Financial Update',
        message: data.message || `Financial update: ${data.description || ''}`,
        actionable: true,
        actionLabel: 'View',
        actionUrl: data.url || '/financial/transactions',
        metadata: data
      })
    }

    // System notifications
    const handleSystemNotification = (data: any) => {
      addNotification({
        type: data.severity === 'critical' ? 'error' : 
              data.severity === 'warning' ? 'warning' : 'info',
        category: 'system',
        title: data.title || 'System Alert',
        message: data.message || data.description || 'System notification',
        actionable: data.actionable || false,
        actionLabel: data.actionLabel,
        actionUrl: data.url,
        metadata: data
      })
    }

    // Register event listeners (some gateways emit short names without `tenant:` prefix)
    socket.on('notification', handleTenantNotification)
    socket.on('inbox:update', handleTenantNotification)
    socket.on('tenant:notification', handleTenantNotification)
    socket.on('tenant:employee:update', handleEmployeeNotification)
    socket.on('tenant:employee:new', handleEmployeeNotification)
    socket.on('tenant:employee:delete', handleEmployeeNotification)
    socket.on('tenant:sales:new', handleSalesNotification)
    socket.on('tenant:sales:update', handleSalesNotification)
    socket.on('tenant:inventory:alert', handleInventoryNotification)
    socket.on('tenant:inventory:low_stock', handleInventoryNotification)
    socket.on('tenant:inventory:out_of_stock', handleInventoryNotification)
    socket.on('tenant:financial:update', handleFinancialNotification)
    socket.on('tenant:financial:payment', handleFinancialNotification)
    socket.on('tenant:system:alert', handleSystemNotification)
    socket.on('tenant:system:update', handleSystemNotification)

    // Cleanup listeners on unmount
    return () => {
      socket.off('notification', handleTenantNotification)
      socket.off('inbox:update', handleTenantNotification)
      socket.off('tenant:notification', handleTenantNotification)
      socket.off('tenant:employee:update', handleEmployeeNotification)
      socket.off('tenant:employee:new', handleEmployeeNotification)
      socket.off('tenant:employee:delete', handleEmployeeNotification)
      socket.off('tenant:sales:new', handleSalesNotification)
      socket.off('tenant:sales:update', handleSalesNotification)
      socket.off('tenant:inventory:alert', handleInventoryNotification)
      socket.off('tenant:inventory:low_stock', handleInventoryNotification)
      socket.off('tenant:inventory:out_of_stock', handleInventoryNotification)
      socket.off('tenant:financial:update', handleFinancialNotification)
      socket.off('tenant:financial:payment', handleFinancialNotification)
      socket.off('tenant:system:alert', handleSystemNotification)
      socket.off('tenant:system:update', handleSystemNotification)
    }
  }, [socket, enabled, addNotification])

  const unreadCount = notifications.filter(n => !n.read).length

  return {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll
  }
}

