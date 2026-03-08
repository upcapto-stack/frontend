/**
 * My Profile Quick Widget
 * Quick profile card with key info
 * 
 * Uses existing user data from useAuth hook
 */

'use client'

import { Card, CardContent } from '@/components/ui/card'
import { User, Mail, Building2 } from 'lucide-react'
import { useAuth } from '@etelios/shared'
import type { User as UserType } from '@/lib/rbac'
import { toDeptValue } from '@/lib/dept-utils'

interface MyProfileQuickProps {
  user: UserType
}

export default function MyProfileQuick({ user }: MyProfileQuickProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <User className="h-6 w-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
            {user.name || 'Employee'}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
            {user.role?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Employee'}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {user.email && (
          <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
            <Mail className="h-3 w-3" />
            <span className="truncate">{user.email}</span>
          </div>
        )}
        {(user as { department?: unknown }).department != null && (
          <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
            <Building2 className="h-3 w-3" />
            <span className="truncate">{toDeptValue((user as { department?: unknown }).department)}</span>
          </div>
        )}
      </div>
    </div>
  )
}

