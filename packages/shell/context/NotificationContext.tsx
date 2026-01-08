'use client'

import React, { createContext, useContext, ReactNode, useEffect } from 'react'
import { useSocket } from '@/hooks/useSocket'
import { useNotifications, Notification } from '@/hooks/useNotifications'
import { useAuth } from '@etelios/shared'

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
 * CRITICAL: Only connects when user is authenticated
 */
export function NotificationProvider({ children, enabled = true }: NotificationProviderProps) {
  // Check authentication state
  const { isAuthenticated, loading: authLoading } = useAuth()
  
  // Set up WebSocket connection with autoConnect: false
  // We'll manually connect when authenticated
  const { socket, isConnected, isConnecting, connect, disconnect, reconnect } = useSocket({
    enabled: enabled && isAuthenticated, // Only enable when authenticated
    autoConnect: false, // CRITICAL: Don't auto-connect - we'll connect manually after auth check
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

  // Connect when authenticated, disconnect when not
  useEffect(() => {
    // Wait for auth check to complete
    if (authLoading) {
      return
    }

    if (isAuthenticated && enabled) {
      // User is authenticated - connect socket
      connect()
    } else {
      // User is not authenticated - disconnect socket
      disconnect()
    }

    // Cleanup on unmount or auth change
    return () => {
      if (!isAuthenticated) {
        disconnect()
      }
    }
  }, [isAuthenticated, enabled, authLoading, connect, disconnect])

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

