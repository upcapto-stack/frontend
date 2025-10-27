'use client'

import { Badge } from '../ui/badge'
import { CheckCircle, XCircle, AlertCircle, Clock, User, Package, DollarSign, Truck, Edit, Trash2, Plus, X, Check, X as XIcon, Edit as EditIcon, Trash2 as TrashIcon, Plus as PlusIcon, User as UserIcon, Package as PackageIcon, DollarSign as DollarIcon, Clock as ClockIcon, AlertCircle as AlertCircleIcon, XCircle as XCircleIcon, Check as CheckIcon } from 'lucide-react'

interface TimelineEvent {
  id: string
  type: 'success' | 'error' | 'warning' | 'info' | 'neutral'
  title: string
  description?: string
  timestamp: string
  user?: string
  metadata?: Record<string, any>
  icon?: 'check' | 'error' | 'warning' | 'clock' | 'user' | 'package' | 'dollar' | 'truck' | 'edit' | 'delete' | 'plus'
}

interface TimelineProps {
  events: TimelineEvent[]
  className?: string
}

export default function Timeline({ events, className = '' }: TimelineProps) {
  const getIcon = (icon?: string) => {
    const iconClass = "h-4 w-4"
    switch (icon) {
      case 'check': return <CheckCircle className={iconClass} />
      case 'error': return <XCircle className={iconClass} />
      case 'warning': return <AlertCircle className={iconClass} />
      case 'clock': return <Clock className={iconClass} />
      case 'user': return <User className={iconClass} />
      case 'package': return <Package className={iconClass} />
      case 'dollar': return <DollarSign className={iconClass} />
      case 'truck': return <Truck className={iconClass} />
      case 'edit': return <Edit className={iconClass} />
      case 'delete': return <Trash2 className={iconClass} />
      case 'plus': return <Plus className={iconClass} />
      default: return <Clock className={iconClass} />
    }
  }

  const getTypeColor = (type: string) => {
    const colors = {
      success: 'from-green-500 to-green-600',
      error: 'from-red-500 to-red-600',
      warning: 'from-yellow-500 to-yellow-600',
      info: 'from-blue-500 to-blue-600',
      neutral: 'from-gray-500 to-gray-600'
    }
    return colors[type as keyof typeof colors] || colors.neutral
  }

  const getTypeBg = (type: string) => {
    const backgrounds = {
      success: 'bg-green-50 dark:bg-green-900/20',
      error: 'bg-red-50 dark:bg-red-900/20',
      warning: 'bg-yellow-50 dark:bg-yellow-900/20',
      info: 'bg-blue-50 dark:bg-blue-900/20',
      neutral: 'bg-gray-50 dark:bg-gray-800'
    }
    return backgrounds[type as keyof typeof backgrounds] || backgrounds.neutral
  }

  return (
    <div className={`relative ${className}`}>
      {/* Vertical Line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 to-pink-200 dark:from-blue-800 dark:via-purple-800 dark:to-pink-800"></div>

      {/* Events */}
      <div className="space-y-6">
        {events.map((event, index) => (
          <div key={event.id} className="relative pl-16">
            {/* Icon Circle */}
            <div className={`absolute left-0 h-12 w-12 rounded-full bg-gradient-to-r ${getTypeColor(event.type)} flex items-center justify-center text-white shadow-lg`}>
              {getIcon(event.icon)}
            </div>

            {/* Content */}
            <div className={`${getTypeBg(event.type)} rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h4 className="font-semibold text-white mb-1">{event.title}</h4>
                  {event.description && (
                    <p className="text-sm text-gray-200 mb-2">{event.description}</p>
                  )}
                  <div className="flex items-center gap-3 text-xs text-gray-200">
                    <span>{event.timestamp}</span>
                    {event.user && (
                      <>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {event.user}
                        </span>
                      </>
                    )}
                  </div>
                  {event.metadata && Object.keys(event.metadata).length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {Object.entries(event.metadata).map(([key, value]) => (
                        <Badge key={key} variant="outline" className="text-xs">
                          {key}: {value?.toString()}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
