'use client'

import React, { createContext, useContext, ReactNode } from 'react'
import { useSocket } from '@/hooks/useSocket'
import { useNotifications, Notification } from '@/hooks/useNotifications'

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  isConnected: boolean
  isConnecting: boolean
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  deleteNotification: (id: string) => void
  clearAll: () => void
  reconnect: () => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

interface NotificationProviderProps {
  children: ReactNode
  enabled?: boolean
}

/**
 * Global Notification Provider
 * Manages WebSocket connection and real-time notifications
 */
export function NotificationProvider({ children, enabled = true }: NotificationProviderProps) {
  // Set up WebSocket connection
  const { socket, isConnected, isConnecting, reconnect } = useSocket({
    enabled,
    autoConnect: true,
    onConnect: () => {
      console.log('✅ Notification service connected')
    },
    onDisconnect: () => {
      // Disconnect handled in useSocket hook
      // Silent disconnect - backend might not be ready
    },
    onError: (error) => {
      // Only log non-connection errors
      const errorMsg = error?.message || String(error)
      if (!errorMsg.includes('ECONNREFUSED') && !errorMsg.includes('Network Error')) {
        console.error('❌ Notification service error:', error)
      }
    }
  })

  // Set up notifications
  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll
  } = useNotifications({
    socket,
    enabled,
    showToasts: true,
    maxNotifications: 100
  })

  const value: NotificationContextType = {
    notifications,
    unreadCount,
    isConnected,
    isConnecting,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
    reconnect
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}

/**
 * Hook to use notification context
 */
export function useNotificationContext(): NotificationContextType {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error('useNotificationContext must be used within a NotificationProvider')
  }
  return context
}

