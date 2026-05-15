'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { io, Socket } from 'socket.io-client'
import { useAuthStore } from '@etelios/shared/stores'

/**
 * Socket.IO is opt-in for local dev (unset = off) so Shell pointed at a remote API does not
 * spam failed `wss://` attempts. Production: unset defaults to on. Override anytime:
 * - `NEXT_PUBLIC_SOCKET_IO_ENABLED=true` — connect in dev
 * - `NEXT_PUBLIC_SOCKET_IO_ENABLED=false` — disable everywhere
 */
function isSocketIoGloballyEnabled(): boolean {
  const v = process.env.NEXT_PUBLIC_SOCKET_IO_ENABLED?.trim().toLowerCase()
  if (v === 'false' || v === '0' || v === 'no') return false
  if (v === 'true' || v === '1' || v === 'yes') return true
  return process.env.NODE_ENV === 'production'
}

/**
 * `polling` only avoids WebSocket upgrade — use when corporate firewall blocks `wss://` or API has no WS.
 * Example: `NEXT_PUBLIC_SOCKET_IO_TRANSPORTS=polling`
 */
function parseSocketTransports(): ('websocket' | 'polling')[] {
  const raw = process.env.NEXT_PUBLIC_SOCKET_IO_TRANSPORTS?.trim()
  if (!raw) return ['websocket', 'polling']
  const parts = raw.split(',').map((s) => s.trim().toLowerCase())
  const out: ('websocket' | 'polling')[] = []
  if (parts.includes('polling')) out.push('polling')
  if (parts.includes('websocket')) out.push('websocket')
  return out.length > 0 ? out : ['websocket', 'polling']
}

interface UseSocketOptions {
  enabled?: boolean
  autoConnect?: boolean
  onConnect?: () => void
  onDisconnect?: () => void
  onError?: (error: Error) => void
}

interface UseSocketReturn {
  socket: Socket | null
  isConnected: boolean
  isConnecting: boolean
  connect: () => void
  disconnect: () => void
  reconnect: () => void
}

/**
 * Hook for managing Socket.IO connection
 * Automatically handles authentication and reconnection
 */
export function useSocket(options: UseSocketOptions = {}): UseSocketReturn {
  const {
    enabled = true,
    autoConnect = true,
    onConnect,
    onDisconnect,
    onError
  } = options

  const [socket, setSocket] = useState<Socket | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const socketRef = useRef<Socket | null>(null)
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const isConnectingRef = useRef(false)
  const hasConnectedRef = useRef(false)
  const connectFailureCountRef = useRef(0)
  const gaveUpRef = useRef(false)
  
  // Store callbacks in refs to avoid recreating connect function
  const callbacksRef = useRef({ onConnect, onDisconnect, onError })

  // Update callbacks ref when they change
  useEffect(() => {
    callbacksRef.current = { onConnect, onDisconnect, onError }
  }, [onConnect, onDisconnect, onError])

  // Get WebSocket URL from environment or default
  const getSocketUrl = useCallback(() => {
    // First, try explicit WebSocket URL
    if (process.env.NEXT_PUBLIC_WS_URL || process.env.NEXT_PUBLIC_WS_SERVER_URL) {
      return process.env.NEXT_PUBLIC_WS_URL || process.env.NEXT_PUBLIC_WS_SERVER_URL || ''
    }
    
    // Otherwise, construct from API base URL
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || ''
    if (apiBaseUrl) {
      // Convert http:// to ws:// and https:// to wss://
      const wsUrl = apiBaseUrl
        .replace(/^https:\/\//, 'wss://')
        .replace(/^http:\/\//, 'ws://')
        .replace(/\/api\/?$/, '') // Remove /api suffix if present
      return wsUrl
    }
    
    // Fallback: return empty string (connection will fail gracefully)
    return ''
  }, [])

  // Connect to WebSocket server
  const connect = useCallback(() => {
    if (!enabled || !isSocketIoGloballyEnabled()) return
    if (gaveUpRef.current) return

    // CRITICAL: Check authentication BEFORE any connection attempt
    const store = useAuthStore.getState()
    const token = store.token
    if (!token || token.length < 20 || token.includes('mock') || token.startsWith('mock-')) {
      // No token or invalid/mock token - don't attempt connection (avoids "Invalid token" from server)
      return
    }
    
    // Don't connect if already connected or connecting
    if (socketRef.current?.connected || isConnectingRef.current) {
      return
    }

    // Drop failed socket instance so we can retry cleanly
    if (socketRef.current && !socketRef.current.connected) {
      try {
        socketRef.current.removeAllListeners()
        socketRef.current.disconnect()
      } catch {
        /* ignore */
      }
      socketRef.current = null
    }

    // Prevent duplicate parallel attempts
    if (hasConnectedRef.current && socketRef.current) {
      return
    }

    isConnectingRef.current = true
    hasConnectedRef.current = true

    try {
      setIsConnecting(true)

      // Get user data (token already checked above)
      const user = store.user

      const socketUrl = getSocketUrl()
      if (!socketUrl.trim()) {
        setIsConnecting(false)
        isConnectingRef.current = false
        hasConnectedRef.current = false
        return
      }

      const transports = parseSocketTransports()

      // Create socket connection with authentication
      // Use autoConnect: false first, then connect manually after handlers are attached
      const newSocket = io(socketUrl, {
        auth: {
          token: token,
          tenantId: user?.tenantId || undefined
        },
        transports,
        reconnection: !gaveUpRef.current,
        reconnectionDelay: 2000,
        reconnectionDelayMax: 10000,
        reconnectionAttempts: 2,
        timeout: 20000,
        forceNew: false,
        autoConnect: false // Don't connect immediately
        // Note: console suppression for engine.io/socket.io is handled globally
        // in this hook's console.error override; do not use the unsupported
        // 'logger' option here because it's not part of the typed options.
      })

      // Attach error handlers BEFORE connecting
      // This ensures we catch all errors including engine.io internal errors
      
      // Suppress engine.io transport errors
      newSocket.io?.on('error', (error: any) => {
        const errorMsg = error?.message || String(error) || ''
        if (errorMsg.includes('ECONNREFUSED') || 
            errorMsg.includes('websocket error') ||
            errorMsg.includes('Connection refused') ||
            errorMsg.includes('transport error')) {
          // Silently ignore - backend not available
          return
        }
      })

      // Now connect after handlers are attached
      newSocket.connect()

      // Connection event handlers
      newSocket.on('connect', () => {
        connectFailureCountRef.current = 0
        gaveUpRef.current = false
        setIsConnected(true)
        setIsConnecting(false)
        isConnectingRef.current = false
        callbacksRef.current.onConnect?.()
      })

      newSocket.on('disconnect', (reason) => {
        // Only log if it's not a client-initiated disconnect
        if (reason !== 'io client disconnect') {
          }
        setIsConnected(false)
        setIsConnecting(false)
        isConnectingRef.current = false
        hasConnectedRef.current = false
        callbacksRef.current.onDisconnect?.()

        // Auto-reconnect on unexpected disconnects (but not on connection refused)
        if (reason === 'io server disconnect') {
          reconnectTimeoutRef.current = setTimeout(() => {
            if (gaveUpRef.current) return
            hasConnectedRef.current = false
            connect()
          }, 5000)
        } else if (reason === 'transport close' || reason === 'transport error') {
          reconnectTimeoutRef.current = setTimeout(() => {
            if (gaveUpRef.current) return
            hasConnectedRef.current = false
            connect()
          }, 5000)
        }
      })

      newSocket.on('connect_error', (error) => {
        // Check error message
        const errorMsg = error?.message || String(error) || ''
        const isConnectionError =
          errorMsg.includes('ECONNREFUSED') ||
          errorMsg.includes('Network Error') ||
          errorMsg.includes('websocket error') ||
          errorMsg.includes('xhr poll error') ||
          errorMsg.includes('Connection refused') ||
          errorMsg.includes('timeout') ||
          errorMsg.includes('TLS') ||
          errorMsg.includes('SSL')
        const isAuthError =
          errorMsg.includes('Invalid token') ||
          errorMsg.includes('invalid token') ||
          errorMsg.includes('Unauthorized') ||
          errorMsg.includes('Authentication failed')

        if (isAuthError) {
          callbacksRef.current.onError?.(error)
        } else if (!isConnectionError) {
          console.error('❌ WebSocket connection error:', error)
          callbacksRef.current.onError?.(error)
        } else {
          connectFailureCountRef.current += 1
          if (connectFailureCountRef.current >= 3) {
            gaveUpRef.current = true
            try {
              newSocket.removeAllListeners()
              newSocket.disconnect()
            } catch {
              /* ignore */
            }
            socketRef.current = null
            setSocket(null)
            if (process.env.NODE_ENV === 'development') {
              console.info(
                '[socket] Stopped reconnecting. In dev, Socket.IO is off unless NEXT_PUBLIC_SOCKET_IO_ENABLED=true. If you need it: set that, or NEXT_PUBLIC_SOCKET_IO_TRANSPORTS=polling when WebSocket is blocked.'
              )
            }
          }
        }
        setIsConnecting(false)
        isConnectingRef.current = false
        hasConnectedRef.current = false
      })

      newSocket.on('error', (error) => {
        // Suppress internal engine.io and auth errors
        const errorMsg = error?.message || String(error) || ''
        const isConnectionError = 
          errorMsg.includes('ECONNREFUSED') || 
          errorMsg.includes('Network Error') ||
          errorMsg.includes('websocket error') ||
          errorMsg.includes('xhr poll error') ||
          errorMsg.includes('Connection refused') ||
          errorMsg.includes('transport error')
        const isAuthError = 
          errorMsg.includes('Invalid token') || 
          errorMsg.includes('invalid token') ||
          errorMsg.includes('Unauthorized')
        
        if (isAuthError) {
          callbacksRef.current.onError?.(error)
        } else if (!isConnectionError && error) {
          console.error('❌ WebSocket error:', error)
          callbacksRef.current.onError?.(error)
        }
      })

      // Authentication error handling
      newSocket.on('unauthorized', (error) => {
        console.error('❌ WebSocket unauthorized:', error)
        setIsConnecting(false)
        isConnectingRef.current = false
        hasConnectedRef.current = false
        setTimeout(() => {
          if (gaveUpRef.current) return
          hasConnectedRef.current = false
          connect()
        }, 1000)
      })

      socketRef.current = newSocket
      setSocket(newSocket)
    } catch (error) {
      console.error('❌ Failed to create WebSocket connection:', error)
      setIsConnecting(false)
      isConnectingRef.current = false
      hasConnectedRef.current = false
      callbacksRef.current.onError?.(error as Error)
    }
  }, [enabled, getSocketUrl])

  // Disconnect from WebSocket server
  const disconnect = useCallback(() => {
    connectFailureCountRef.current = 0
    gaveUpRef.current = false
    if (socketRef.current) {
      socketRef.current.disconnect()
      socketRef.current = null
      setSocket(null)
      setIsConnected(false)
      setIsConnecting(false)
      isConnectingRef.current = false
      hasConnectedRef.current = false
    }
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current)
      reconnectTimeoutRef.current = null
    }
  }, [])

  // Reconnect to WebSocket server
  const reconnect = useCallback(() => {
    gaveUpRef.current = false
    connectFailureCountRef.current = 0
    disconnect()
    setTimeout(() => connect(), 500)
  }, [connect, disconnect])

  // Global error handler to suppress WebSocket errors from engine.io-client
  useEffect(() => {
    // Only suppress if backend is not available (connection errors)
    const originalError = console.error
    const shouldSuppress = (args: any[]): boolean => {
      for (const arg of args) {
        const str = String(arg)
        // Browser / engine.io: "WebSocket connection to 'wss://...' failed"
        if (str.includes('WebSocket connection to') && str.includes('failed')) {
          return true
        }
        if (str.includes('wss://') && str.includes('socket.io')) {
          return true
        }
        // Suppress WebSocket connection errors
        if (str.includes('websocket error') && 
            (str.includes('engine.io') || str.includes('transport'))) {
          return true
        }
        // Suppress "Invalid token" from Socket.IO auth (server rejects handshake)
        if (str.includes('Invalid token') || str === 'Invalid token') {
          return true
        }
        if (arg && typeof arg === 'object') {
          const msg = arg.message || arg.toString() || ''
          if ((msg.includes('ECONNREFUSED') || 
               msg.includes('Connection refused') ||
               msg.includes('websocket error')) &&
              (msg.includes('engine.io') || msg.includes('transport'))) {
            return true
          }
          if (msg.includes('Invalid token') || msg === 'Invalid token') {
            return true
          }
          if (arg.stack && 
              String(arg.stack).includes('engine.io-client') &&
              String(arg.stack).includes('transport')) {
            return true
          }
          if (arg.stack && 
              (String(arg.stack).includes('socket.io-client') || String(arg.stack).includes('socket.io/client')) &&
              (msg.includes('Invalid token') || str.includes('Invalid token'))) {
            return true
          }
        }
      }
      return false
    }

    // Override console.error to filter WebSocket connection errors
    console.error = (...args: any[]) => {
      let suppress = false
      try {
        suppress = shouldSuppress(args)
      } catch (err) {
        // If our suppression logic throws for any unexpected arg shape,
        // don't let that break the app's error logging. Fall back to
        // not suppressing so the original console.error runs.
        suppress = false
      }

      if (suppress) {
        // Suppress WebSocket connection errors silently
        // Backend might not be available - this is expected
        return
      }

      // Call original for all other errors, but guard in case originalError
      // is not a function or throws (defensive programming).
      if (typeof originalError === 'function') {
        try {
          const safeArgs = Array.isArray(args) ? args : [args]
          originalError.apply(console, safeArgs)
        } catch (err) {
          try {
            originalError(Array.isArray(args) ? args[0] : args)
          } catch {
            // If even console.error throws, swallow to avoid cascading failures.
          }
        }
      }
    }

    return () => {
      // Restore original console.error on cleanup
      console.error = originalError
    }
  }, [])

  // Auto-connect on mount if enabled AND authenticated
  useEffect(() => {
    if (!autoConnect || !enabled || !isSocketIoGloballyEnabled() || hasConnectedRef.current) {
      return
    }

    // CRITICAL: Only connect if user is authenticated with a real token
    const store = useAuthStore.getState()
    const token = store.token
    if (!token || token.length < 20 || token.includes('mock') || token.startsWith('mock-')) {
      return
    }

    connect()

    // Cleanup on unmount
    return () => {
      disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoConnect, enabled])

  return {
    socket,
    isConnected,
    isConnecting,
    connect,
    disconnect,
    reconnect
  }
}

