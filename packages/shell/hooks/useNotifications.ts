'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { Socket } from 'socket.io-client'
import { toast } from 'react-hot-toast'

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
    maxNotifications = 100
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
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    )
  }, [])

  // Mark all notifications as read
  const markAllAsRead = useCallback(() => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    )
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

  // Set up WebSocket event listeners
  useEffect(() => {
    if (!socket || !enabled || !socket.connected) {
      return
    }

    console.log('🔔 Setting up notification listeners...')

    // General tenant notifications
    const handleTenantNotification = (data: any) => {
      console.log('📬 Received tenant notification:', data)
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

    // Register event listeners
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

