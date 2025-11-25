/**
 * Workforce WebSocket Hook
 * Wrapper around useSocket for workforce-specific events
 * 
 * WebSocket Events Supported:
 * - attendance.*
 * - time_tracking.*
 * - task.*
 * - payroll.*
 * - leave.*
 * - notifications.*
 */

'use client'

import { useEffect } from 'react'
import { useSocket } from './useSocket'
import type { Socket } from 'socket.io-client'

interface UseWorkforceSocketOptions {
  events?: string[]
  onEvent?: (event: string, data: any) => void
  enabled?: boolean
}

interface UseWorkforceSocketReturn {
  socket: Socket | null
  isConnected: boolean
  isConnecting: boolean
  subscribe: (event: string, handler: (data: any) => void) => void
  unsubscribe: (event: string, handler?: (data: any) => void) => void
}

export function useWorkforceSocket(options: UseWorkforceSocketOptions = {}): UseWorkforceSocketReturn {
  const { events = [], onEvent, enabled = true } = options

  const { socket, isConnected, isConnecting, connect, disconnect } = useSocket({
    enabled,
    autoConnect: true,
    onConnect: () => {
      // Join workforce room
      if (socket) {
        socket.emit('join:workforce')
      }
    }
  })

  // Subscribe to events
  useEffect(() => {
    if (!socket || !isConnected) return

    const handlers: Array<{ event: string; handler: (data: any) => void }> = []

    events.forEach(event => {
      const handler = (data: any) => {
        onEvent?.(event, data)
      }
      socket.on(event, handler)
      handlers.push({ event, handler })
    })

    return () => {
      handlers.forEach(({ event, handler }) => {
        socket.off(event, handler)
      })
    }
  }, [socket, isConnected, events, onEvent])

  const subscribe = (event: string, handler: (data: any) => void) => {
    if (socket && isConnected) {
      socket.on(event, handler)
    }
  }

  const unsubscribe = (event: string, handler?: (data: any) => void) => {
    if (socket && isConnected) {
      if (handler) {
        socket.off(event, handler)
      } else {
        socket.off(event)
      }
    }
  }

  return {
    socket,
    isConnected,
    isConnecting,
    subscribe,
    unsubscribe
  }
}

