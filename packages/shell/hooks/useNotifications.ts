'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Socket } from 'socket.io-client'
import { toast } from 'react-hot-toast'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { shellQueryKeys } from '@/core/api/queryKeys'
import {
  patchShellNotificationRead,
  patchShellNotificationsReadAll,
} from '@/core/api/shellNotificationInboxWritesApi'
import type { Notification } from '@/core/api/shellNotificationInboxReadsApi'
import { useShellNotificationInboxQuery } from '@/hooks/useShellNotificationInboxQuery'

export type { Notification } from '@/core/api/shellNotificationInboxReadsApi'

interface UseNotificationsOptions {
  socket: Socket | null
  enabled?: boolean
  showToasts?: boolean
  maxNotifications?: number
  /** Load & refresh from notification APIs (works when WebSocket is down) */
  syncFromApi?: boolean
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

  const queryClient = useQueryClient()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const toastIdRef = useRef<string | null>(null)

  const invalidateInbox = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: shellQueryKeys.notificationInboxRoot() })
  }, [queryClient])

  const markOneReadMutation = useMutation({
    mutationFn: patchShellNotificationRead,
    onSettled: invalidateInbox,
  })

  const markAllReadMutation = useMutation({
    mutationFn: patchShellNotificationsReadAll,
    onSettled: invalidateInbox,
  })

  const inboxQuery = useShellNotificationInboxQuery(enabled && syncFromApi, maxNotifications)

  useEffect(() => {
    if (!syncFromApi || inboxQuery.data === undefined) return
    const fromApi = inboxQuery.data
    setNotifications((prev) => {
      const realtime = prev.filter((n) => n.id.startsWith('notif_'))
      const merged = [...fromApi, ...realtime].sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
      return merged.slice(0, maxNotifications)
    })
  }, [inboxQuery.data, maxNotifications, syncFromApi])

  function getNotificationIcon(type: string) {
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

  // Add notification to state
  const addNotification = useCallback(
    (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
      const newNotification: Notification = {
        ...notification,
        id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString(),
        read: false,
      }

      setNotifications((prev) => {
        const updated = [newNotification, ...prev]
        return updated.slice(0, maxNotifications)
      })

      // Show toast notification
      if (showToasts) {
        const toastOptions = {
          duration: notification.type === 'error' ? 5000 : 4000,
          position: 'top-right' as const,
          icon: getNotificationIcon(notification.type),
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
              icon: '⚠️',
            })
            break
          case 'info':
          default:
            toastIdRef.current = toast(notification.message, toastOptions)
            break
        }
      }
    },
    [showToasts, maxNotifications]
  )

  // Mark notification as read
  const markAsRead = useCallback(
    (id: string) => {
      setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
      if (id.startsWith('notif_')) return
      markOneReadMutation.mutate(id)
    },
    [markOneReadMutation]
  )

  // Mark all notifications as read
  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
    markAllReadMutation.mutate()
  }, [markAllReadMutation])

  // Delete notification
  const deleteNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }, [])

  // Clear all notifications
  const clearAll = useCallback(() => {
    setNotifications([])
  }, [])

  // Set up WebSocket event listeners
  useEffect(() => {
    if (!socket || !enabled || !socket.connected) {
      return
    }

    const handleTenantNotification = (data: unknown) => {
      const d = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>
      addNotification({
        type: (d.type as Notification['type']) || 'info',
        category: (d.category as Notification['category']) || 'general',
        title: (d.title as string) || 'Notification',
        message: (d.message as string) || (d.content as string) || 'New notification',
        actionable: Boolean(d.actionable),
        actionLabel: d.actionLabel as string | undefined,
        actionUrl: d.actionUrl as string | undefined,
        metadata: d.metadata as Record<string, unknown> | undefined,
      })
    }

    const handleEmployeeNotification = (data: unknown) => {
      const d = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>
      addNotification({
        type: 'info',
        category: 'employee',
        title: (d.title as string) || 'Employee Update',
        message: (d.message as string) || `Employee ${(d.action as string) || 'updated'}`,
        actionable: true,
        actionLabel: 'View',
        actionUrl: (d.url as string) || '/hr/employees',
        metadata: d as Record<string, unknown>,
      })
    }

    const handleSalesNotification = (data: unknown) => {
      const d = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>
      addNotification({
        type: 'success',
        category: 'order',
        title: (d.title as string) || 'New Order',
        message: (d.message as string) || `Order #${(d.orderId as string) || 'N/A'} received`,
        actionable: true,
        actionLabel: 'View Order',
        actionUrl: (d.url as string) || `/sales/orders/${d.orderId}`,
        metadata: d as Record<string, unknown>,
      })
    }

    const handleInventoryNotification = (data: unknown) => {
      const d = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>
      const notificationType =
        d.alertType === 'low_stock' ? 'warning' : d.alertType === 'out_of_stock' ? 'error' : 'info'

      addNotification({
        type: notificationType,
        category: 'inventory',
        title: (d.title as string) || 'Inventory Alert',
        message: (d.message as string) || `Stock alert: ${(d.productName as string) || 'Product'}`,
        actionable: true,
        actionLabel: 'View Stock',
        actionUrl: (d.url as string) || '/inventory/stock',
        metadata: d as Record<string, unknown>,
      })
    }

    const handleFinancialNotification = (data: unknown) => {
      const d = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>
      addNotification({
        type: d.type === 'payment_failed' ? 'error' : 'success',
        category: 'finance',
        title: (d.title as string) || 'Financial Update',
        message: (d.message as string) || `Financial update: ${(d.description as string) || ''}`,
        actionable: true,
        actionLabel: 'View',
        actionUrl: (d.url as string) || '/financial/transactions',
        metadata: d as Record<string, unknown>,
      })
    }

    const handleSystemNotification = (data: unknown) => {
      const d = (data && typeof data === 'object' ? data : {}) as Record<string, unknown>
      addNotification({
        type: d.severity === 'critical' ? 'error' : d.severity === 'warning' ? 'warning' : 'info',
        category: 'system',
        title: (d.title as string) || 'System Alert',
        message: (d.message as string) || (d.description as string) || 'System notification',
        actionable: Boolean(d.actionable),
        actionLabel: d.actionLabel as string | undefined,
        actionUrl: d.url as string | undefined,
        metadata: d as Record<string, unknown>,
      })
    }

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

  const unreadCount = notifications.filter((n) => !n.read).length

  return {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
  }
}
