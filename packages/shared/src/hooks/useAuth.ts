'use client'

import { useState, useEffect } from 'react'
import { User, Check, User as UserIcon, Check as CheckIcon } from 'lucide-react'


interface User {
  email: string
  role: string
  tenant: string
  loginTime: string
}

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
    const checkAuth = () => {
      try {
        const userData = localStorage.getItem('user')
        if (userData) {
          const parsedUser = JSON.parse(userData)
          setUser(parsedUser)
          setIsAuthenticated(true)
        }
      } catch (error) {
        console.error('Error parsing user data:', error)
        localStorage.removeItem('user')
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