'use client'

import { useState, useEffect } from 'react'
import { authService, User } from '@/lib/auth-service'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
}

export function useAuth(): AuthState {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing user session
    const checkAuth = async () => {
      try {
        // Check if user is authenticated
        if (authService.isAuthenticated()) {
          // Get current user from auth service
          const currentUser = await authService.getCurrentUser()
          if (currentUser) {
            setUser(currentUser)
            setIsAuthenticated(true)
          } else {
            // User data is invalid, clear auth
            setIsAuthenticated(false)
            setUser(null)
          }
        } else {
          setIsAuthenticated(false)
          setUser(null)
        }
      } catch (error) {
        console.error('Error checking authentication:', error)
        setIsAuthenticated(false)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  return {
    user,
    isAuthenticated,
    loading
  }
}