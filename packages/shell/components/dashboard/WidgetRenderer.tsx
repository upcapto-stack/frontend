/**
 * Widget Renderer Component
 * Handles dynamic widget loading, drag/drop layout, and localStorage persistence
 * 
 * Features:
 * - Dynamic imports for widgets (code splitting)
 * - Drag and drop reordering
 * - Hide/show widgets
 * - Responsive grid layout
 * - localStorage persistence
 * - Error boundaries per widget
 */

'use client'

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { Layout, Layouts, Responsive, WidthProvider } from 'react-grid-layout'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { X, GripVertical, Eye, EyeOff, Settings } from 'lucide-react'
import { useWidgetConfig } from '@/hooks/useWidgetConfig'
import dynamic from 'next/dynamic'
import type { User } from '@/lib/rbac'

const ResponsiveGridLayout = WidthProvider(Responsive)

interface WidgetRendererProps {
  user: User
  widgets: Array<{
    id: string
    title: string
    description?: string
    component: string
    alwaysVisible?: boolean
    category?: string
    icon?: string
    color?: string
    size?: 'small' | 'medium' | 'large' | 'full'
  }>
  role?: string
}

// Callback type for widget state changes
type WidgetStateChangeCallback = (widgetId: string, state: { expanded?: boolean; height?: number }) => void

interface WidgetErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

// Widget component mapping
const WIDGET_COMPONENTS: Record<string, () => Promise<any>> = {
  'performance-gamified': () => import('@/widgets/PerformanceGamifiedWidget'),
  'checkin': () => import('@/widgets/CheckInWidget'),
  'active-timer': () => import('@/widgets/ActiveTimerWidget'),
  'today-tasks': () => import('@/widgets/TodayTasksWidget'),
  'payroll-preview': () => import('@/widgets/PayrollPreviewWidget'),
  'leave-balance': () => import('@/widgets/LeaveBalanceWidget'),
  'notifications': () => import('@/widgets/NotificationsWidget'),
  'performance-mini': () => import('@/widgets/PerformanceMiniCard'),
  'my-profile-quick': () => import('@/widgets/MyProfileQuick'),
  // Separate attendance widget for history only
  'attendance': () => import('@/widgets/AttendanceWidget'),
  'daily-sales': () => import('@/widgets/DailySalesWidget'),
  // Legacy widget names
  'jts': () => import('@/widgets/TasksJobsWidget'),
  'tasksjobs': () => import('@/widgets/TasksJobsWidget'),
  'leaves': () => import('@/widgets/LeavesWidget'),
}

// Error Boundary Component for individual widgets
class WidgetErrorBoundary extends React.Component<
  { children: React.ReactNode; widgetId: string },
  WidgetErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; widgetId: string }) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): WidgetErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(`Widget ${this.props.widgetId} error:`, error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <Card className="border-red-200 dark:border-red-800">
          <CardContent className="p-4">
            <div className="text-center text-sm text-red-600 dark:text-red-400">
              <p>Widget failed to load</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => this.setState({ hasError: false, error: null })}
                className="mt-2"
              >
                Retry
              </Button>
            </div>
          </CardContent>
        </Card>
      )
    }

    return this.props.children
  }
}


export default function WidgetRenderer({ user, widgets, role = 'employee' }: WidgetRendererProps) {
  const { config, updateLayout, toggleWidgetVisibility, resetLayout } = useWidgetConfig(user.id, role)
  const [layouts, setLayouts] = useState<Layouts>({})
  const [visibleWidgets, setVisibleWidgets] = useState<Set<string>>(new Set())
  const [widgetStates, setWidgetStates] = useState<Record<string, { expanded?: boolean; height?: number }>>({})
  const widgetRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const [contentHeights, setContentHeights] = useState<Record<string, number>>({})

  // Debug: Log widgets on mount
  useEffect(() => {
    console.log('WidgetRenderer - Received widgets:', widgets)
    const widgetDetails = widgets.map(w => ({ id: w.id, title: w.title, component: w.component }))
    console.log('WidgetRenderer - Widget IDs:', JSON.stringify(widgetDetails, null, 2))
    const jtsWidget = widgets.find(w => w.id === 'jts' || w.component === 'TasksJobsWidget')
    console.log('WidgetRenderer - JTS widget found:', jtsWidget ? JSON.stringify(jtsWidget, null, 2) : 'NOT FOUND')
  }, [widgets])

  // Initialize visible widgets from config
  useEffect(() => {
    const visible = new Set<string>()
    widgets.forEach(w => {
      if (config.hiddenWidgets?.includes(w.id)) {
        console.log(`WidgetRenderer - Widget ${w.id} (${w.title}) is hidden by config`)
        return
      }
      visible.add(w.id)
    })
    console.log('WidgetRenderer - Setting visible widgets:', Array.from(visible))
    const jtsInVisible = visible.has('jts')
    console.log('WidgetRenderer - JTS in visible set:', jtsInVisible ? 'YES' : 'NO')
    if (!jtsInVisible) {
      console.warn('WidgetRenderer - JTS widget NOT in visible set! All widgets:', widgets.map(w => w.id))
    }
    setVisibleWidgets(visible)
  }, [widgets, config])

  // Filter visible widgets
  const visibleWidgetsList = useMemo(() => {
    const visible = widgets.filter(w => visibleWidgets.has(w.id))
    console.log('WidgetRenderer - Visible widgets:', visible.map(w => ({ id: w.id, title: w.title })))
    const jtsInVisible = visible.find(w => w.id === 'jts')
    console.log('WidgetRenderer - JTS in visible list:', jtsInVisible ? 'YES' : 'NO')
    return visible
  }, [widgets, visibleWidgets])

  // Measure widget content heights using ResizeObserver with debouncing
  useEffect(() => {
    if (visibleWidgetsList.length === 0) return
    
    const observers: ResizeObserver[] = []
    let timeoutId: NodeJS.Timeout | null = null
    const heightUpdateTimeouts: Record<string, NodeJS.Timeout> = {}
    
    // Wait for widgets to render
    timeoutId = setTimeout(() => {
      Object.entries(widgetRefs.current).forEach(([widgetId, element]) => {
        if (!element) return
        
        const observer = new ResizeObserver((entries) => {
          for (const entry of entries) {
            // Use the actual rendered height of the content element
            const contentElement = entry.target as HTMLElement
            // Use offsetHeight for actual rendered height, fallback to contentRect
            const contentHeight = contentElement.offsetHeight || entry.contentRect.height
            if (contentHeight === 0 || contentHeight > 10000) return // Sanity check
            
            // Clear existing timeout for this widget
            if (heightUpdateTimeouts[widgetId]) {
              clearTimeout(heightUpdateTimeouts[widgetId])
            }
            
            // Debounce height updates to prevent infinite loops
            heightUpdateTimeouts[widgetId] = setTimeout(() => {
              const rowHeight = 60
              
              // Get the actual header element to measure its height
              const gridItem = element.closest('.react-grid-item') as HTMLElement
              const headerElement = gridItem?.querySelector('[class*="CardHeader"]') as HTMLElement
              const actualHeaderHeight = headerElement ? headerElement.offsetHeight : 40
              
              // Content height is the actual scroll height of content
              // Add header height + 2px bottom padding only
              const bottomPadding = 2 // Only 2px padding at bottom as requested
              const totalHeight = contentHeight + actualHeaderHeight + bottomPadding
              
              // Calculate exact height in units
              const exactHeightInUnits = totalHeight / rowHeight
              
              // Use floor and add 1 only if there's significant remainder (more than 5px)
              // This prevents extra white space
              let heightInUnits = Math.floor(exactHeightInUnits)
              const remainder = totalHeight % rowHeight
              if (remainder > 5) {
                heightInUnits = Math.ceil(exactHeightInUnits)
              }
              
              // Ensure minimum height but use exact calculated height
              const newHeight = Math.max(3, Math.min(heightInUnits, 50)) // Increased max to allow check-in widget to expand
              
              setContentHeights(prev => {
                const currentHeight = prev[widgetId]
                // Update if height changed (more responsive - smaller threshold)
                if (currentHeight && Math.abs(currentHeight - newHeight) < 0.1) {
                  return prev
                }
                return { ...prev, [widgetId]: newHeight }
              })
            }, 100) // Faster updates for immediate height adjustment
          }
        })
        
        observer.observe(element)
        observers.push(observer)
      })
    }, 100) // Faster initial measurement
    
    return () => {
      if (timeoutId) clearTimeout(timeoutId)
      Object.values(heightUpdateTimeouts).forEach(timeout => clearTimeout(timeout))
      observers.forEach(observer => observer.disconnect())
    }
  }, [visibleWidgetsList.length])

  // Update layouts when content heights change (with debouncing and overlap prevention)
  useEffect(() => {
    if (Object.keys(contentHeights).length === 0) return
    if (Object.keys(layouts).length === 0) return
    
    const timeoutId = setTimeout(() => {
      setLayouts(prevLayouts => {
        const newLayouts: Layouts = {}
        const breakpoints: Array<'lg' | 'md' | 'sm' | 'xs'> = ['lg', 'md', 'sm', 'xs']
        let hasChanges = false
        const processedWidgets = new Set<string>()
        
        breakpoints.forEach(breakpoint => {
          if (!prevLayouts[breakpoint]) return
          
          // First pass: Update heights - more responsive
          const updatedLayout = prevLayouts[breakpoint].map(item => {
            const measuredHeight = contentHeights[item.i]
            if (measuredHeight && Math.abs(measuredHeight - (item.h || 0)) > 0.1) {
              hasChanges = true
              return {
                ...item,
                h: measuredHeight
              }
            }
            return item
          })
          
          // Second pass: Reposition widgets to prevent overlap
          const sortedLayout = [...updatedLayout].sort((a, b) => {
            if (a.y !== b.y) return a.y - b.y
            return a.x - b.x
          })
          
          const repositionedLayout = sortedLayout.map((item, index) => {
            if (processedWidgets.has(item.i)) return item
            processedWidgets.add(item.i)
            
            // Find widgets that overlap with this one
            const overlappingWidgets = sortedLayout.filter(other => {
              if (other.i === item.i) return false
              if (other.y + other.h <= item.y) return false // Above
              if (other.y >= item.y + item.h) return false // Below
              
              // Check horizontal overlap
              const itemRight = item.x + item.w
              const otherRight = other.x + other.w
              return !(itemRight <= other.x || item.x >= otherRight)
            })
            
            if (overlappingWidgets.length > 0) {
              // Move overlapping widgets down
              const maxBottom = Math.max(
                item.y + item.h,
                ...overlappingWidgets.map(w => w.y + w.h)
              )
              
              overlappingWidgets.forEach(overlapping => {
                const overlappingIndex = sortedLayout.findIndex(w => w.i === overlapping.i)
                if (overlappingIndex !== -1 && !processedWidgets.has(overlapping.i)) {
                  sortedLayout[overlappingIndex] = {
                    ...overlapping,
                    y: maxBottom
                  }
                  processedWidgets.add(overlapping.i)
                  hasChanges = true
                }
              })
            }
            
            return item
          })
          
          // Compact vertically to remove gaps
          let currentY = 0
          const compactedLayout = repositionedLayout.map(item => {
            const originalItem = updatedLayout.find(w => w.i === item.i) || item
            if (item.y < currentY) {
              hasChanges = true
              return {
                ...originalItem,
                y: currentY
              }
            }
            currentY = Math.max(currentY, item.y + item.h)
            return originalItem
          })
          
          newLayouts[breakpoint] = compactedLayout
        })
        
        if (hasChanges) {
          updateLayout(newLayouts)
          return newLayouts
        }
        return prevLayouts
      })
    }, 600) // Increased debounce to prevent rapid updates
    
    return () => clearTimeout(timeoutId)
  }, [contentHeights, layouts, updateLayout])

  // Initialize layouts from config with responsive auto-sizing
  useEffect(() => {
    if (config.layouts && Object.keys(config.layouts).length > 0) {
      setLayouts(config.layouts)
    } else {
      // Auto-size widgets based on their type and screen size - Fully responsive
      const getWidgetDimensions = (widget: typeof widgets[0], breakpoint: 'lg' | 'md' | 'sm' | 'xs') => {
        // Determine width based on widget size and breakpoint
        // Increased widths on desktop to utilize more screen space
        let width = 6 // default medium widget - increased from 4
        let height = 4 // default height - will be recalculated based on content
        
        // Responsive width calculation based on screen size
        if (widget.size === 'full') {
          width = 12 // Full width on all devices
        } else if (widget.size === 'large') {
          width = breakpoint === 'lg' ? 12 : breakpoint === 'md' ? 12 : 12 // Full width on all devices for large widgets
        } else if (widget.size === 'small') {
          // Small widgets - responsive width
          width = breakpoint === 'lg' ? 4 : breakpoint === 'md' ? 6 : breakpoint === 'sm' ? 12 : 12
        } else {
          // medium size - default - responsive width
          width = breakpoint === 'lg' ? 6 : breakpoint === 'md' ? 6 : breakpoint === 'sm' ? 12 : 12
        }
        
        // Height will be calculated dynamically from content, these are just initial estimates
        height = 4 // Default initial height
        
        // Height will be calculated dynamically from actual content
        // These are just initial minimum estimates - ResizeObserver will update them
        // No need to set specific heights here as they'll be measured from content
        
        return { width, height }
      }
      
      // Calculate positions automatically - optimized to fill space efficiently
      const calculateLayout = (breakpoint: 'lg' | 'md' | 'sm' | 'xs') => {
        const cols = 12 // All breakpoints use 12 columns
        const layout: Layout[] = []
        let currentY = 0
        let currentX = 0
        let maxYInRow = 0
        const rowWidgets: Array<{ widget: typeof widgets[0], width: number, height: number }> = []
        
        widgets.forEach((widget) => {
          const { width, height } = getWidgetDimensions(widget, breakpoint)
          
          // On small devices (sm, xs), stack all widgets vertically
          if (breakpoint === 'sm' || breakpoint === 'xs') {
            layout.push({
              i: widget.id,
              x: 0,
              y: currentY,
              w: 12, // Full width on small devices
              h: height,
              minW: 12,
              minH: 3,
              maxW: 12,
              maxH: 50, // Allow widgets to expand
            })
            currentY += height
            return
          }
          
          // For larger devices (lg, md), use smart grid layout
          // Check if widget fits in current row
          if (currentX + width > cols) {
            // Move to next row
            currentY += maxYInRow
            currentX = 0
            maxYInRow = 0
            rowWidgets.length = 0
          }
          
          layout.push({
            i: widget.id,
            x: currentX,
            y: currentY,
            w: width,
            h: height,
            minW: breakpoint === 'lg' ? 4 : breakpoint === 'md' ? 4 : breakpoint === 'sm' ? 12 : 12, // Responsive min width
            minH: 3,
            maxW: 12, // Allow full width on larger screens
            maxH: 50, // Allow widgets to expand (for check-in widget)
          })
          
          rowWidgets.push({ widget, width, height })
          currentX += width
          maxYInRow = Math.max(maxYInRow, height)
        })
        
        return layout
      }
      
      const defaultLayouts: Layouts = {
        lg: calculateLayout('lg'),
        md: calculateLayout('md'),
        sm: calculateLayout('sm'),
        xs: calculateLayout('xs'),
      }
      
      setLayouts(defaultLayouts)
      updateLayout(defaultLayouts)
    }
  }, [widgets, config.layouts, updateLayout])

  // Handle widget state change (e.g., camera opened in checkin widget)
  const handleWidgetStateChange = useCallback((widgetId: string, state: { expanded?: boolean; height?: number }) => {
    setWidgetStates(prev => ({ ...prev, [widgetId]: state }))
    
    // Update layout for the specific widget and reposition others to prevent overlap
    if (state.expanded && state.height) {
      setLayouts(prevLayouts => {
        const newLayouts: Layouts = {}
        Object.keys(prevLayouts).forEach(breakpoint => {
          const currentLayout = [...prevLayouts[breakpoint]] // Copy array
          const expandedWidgetIndex = currentLayout.findIndex(item => item.i === widgetId)
          if (expandedWidgetIndex === -1) return
          
          const expandedWidget = currentLayout[expandedWidgetIndex]
          
          // Calculate new height and width for expanded widget
          const expandedHeight = state.height || expandedWidget.h
          const expandedWidth = 12 // Full width on all breakpoints
          const expandedY = expandedWidget.y
          const expandedBottom = expandedY + expandedHeight
          const expandedX = 0
          const expandedRight = expandedX + expandedWidth
          
          // Update expanded widget
          currentLayout[expandedWidgetIndex] = {
            ...expandedWidget,
            h: expandedHeight,
            w: expandedWidth,
            x: expandedX, // Start from left
            y: expandedY
          }
          
          // Reposition widgets that would overlap with expanded widget
          // Sort widgets by Y position first, then by X position
          const sortedWidgets = currentLayout
            .map((item, index) => ({ item, index }))
            .sort((a, b) => {
              if (a.item.y !== b.item.y) return a.item.y - b.item.y
              return a.item.x - b.item.x
            })
          
          // Track the bottom of the expanded widget for widgets that need to move down
          let currentBottom = expandedBottom
          
          sortedWidgets.forEach(({ item, index }) => {
            if (item.i === widgetId) return // Skip the expanded widget itself
            
            const itemTop = item.y
            const itemBottom = item.y + item.h
            const itemLeft = item.x
            const itemRight = item.x + item.w
            
            // Check if widget overlaps with expanded widget (horizontally or vertically)
            const overlapsHorizontally = !(itemRight <= expandedX || itemLeft >= expandedRight)
            const overlapsVertically = !(itemBottom <= expandedY || itemTop >= expandedBottom)
            const isOnSameRow = item.y === expandedY
            const isInExpandedArea = itemTop >= expandedY && itemTop < expandedBottom
            
            // If widget overlaps with expanded widget, move it down
            if ((overlapsHorizontally && overlapsVertically) || 
                (isOnSameRow && overlapsHorizontally) ||
                (isInExpandedArea && overlapsHorizontally)) {
              // Widget overlaps, move it below the expanded widget
              currentLayout[index] = {
                ...item,
                y: currentBottom
              }
              currentBottom = currentBottom + item.h
            } else if (itemTop >= expandedBottom) {
              // Widget is already below, but might need adjustment if other widgets moved
              // Find the widget directly above this one
              const widgetsAbove = sortedWidgets
                .slice(0, sortedWidgets.findIndex(s => s.index === index))
                .filter(s => s.item.y < itemTop)
                .sort((a, b) => b.item.y - a.item.y) // Sort descending to get the closest one
              
              if (widgetsAbove.length > 0) {
                const closestAbove = widgetsAbove[0]
                const newY = closestAbove.item.y + closestAbove.item.h
                // Only move if there's a gap or if it would overlap
                if (newY > itemTop || (newY === itemTop && item.y !== newY)) {
                  currentLayout[index] = {
                    ...item,
                    y: Math.max(newY, expandedBottom) // Ensure it's at least below expanded widget
                  }
                }
              }
            }
          })
          
          // Compact the layout vertically to remove gaps
          const finalLayout = [...currentLayout].sort((a, b) => {
            if (a.y !== b.y) return a.y - b.y
            return a.x - b.x
          })
          
          let currentY = 0
          finalLayout.forEach((item, idx) => {
            const originalIndex = currentLayout.findIndex(i => i.i === item.i)
            if (originalIndex !== -1) {
              if (item.y < currentY) {
                currentLayout[originalIndex] = {
                  ...item,
                  y: currentY
                }
              }
              currentY = Math.max(currentY, item.y + item.h)
            }
          })
          
          newLayouts[breakpoint] = currentLayout
        })
        updateLayout(newLayouts)
        return newLayouts
      })
    } else {
      // Reset to original size - let react-grid-layout handle repositioning with compactType
      setLayouts(prevLayouts => {
        const newLayouts: Layouts = {}
        Object.keys(prevLayouts).forEach(breakpoint => {
          const currentLayout = prevLayouts[breakpoint]
          const resetWidget = currentLayout.find(item => item.i === widgetId)
          if (!resetWidget) return
          
          // Get original dimensions based on breakpoint
          const widget = widgets.find(w => w.id === widgetId)
          let originalWidth = 6 // Updated default to match new sizing
          let originalHeight = 4
          
          if (widget) {
            if (widget.size === 'full') {
              originalWidth = 12
              originalHeight = breakpoint === 'lg' ? 6 : breakpoint === 'md' ? 6 : breakpoint === 'sm' ? 5 : 4
            } else if (widget.size === 'large') {
              originalWidth = breakpoint === 'lg' ? 12 : breakpoint === 'md' ? 12 : 12 // Full width for large widgets
              originalHeight = breakpoint === 'lg' ? 6 : breakpoint === 'md' ? 6 : breakpoint === 'sm' ? 5 : 4
            } else if (widget.size === 'small') {
              originalWidth = breakpoint === 'lg' ? 6 : breakpoint === 'md' ? 6 : breakpoint === 'sm' ? 12 : 12 // Wider on desktop
              originalHeight = 3
            } else {
              // medium - wider on desktop
              originalWidth = breakpoint === 'lg' ? 6 : breakpoint === 'md' ? 6 : breakpoint === 'sm' ? 12 : 12
              originalHeight = 4
            }
            
            // Widget-specific height adjustments
            if (widget.id === 'checkin') {
              originalHeight = breakpoint === 'lg' ? 8 : breakpoint === 'md' ? 7 : breakpoint === 'sm' ? 6 : 6
            } else if (widget.id === 'attendance') {
              originalHeight = breakpoint === 'lg' ? 10 : breakpoint === 'md' ? 9 : breakpoint === 'sm' ? 8 : 7
            }
          }
          
          // Reset widget to original size - react-grid-layout will handle repositioning
          newLayouts[breakpoint] = currentLayout.map(item => {
            if (item.i === widgetId) {
              return {
                ...item,
                h: originalHeight,
                w: originalWidth
                // Keep x and y - let compactType handle repositioning
              }
            }
            return item
          })
        })
        updateLayout(newLayouts)
        return newLayouts
      })
    }
  }, [widgets, updateLayout])

  // Handle layout change (prevent infinite loops)
  const handleLayoutChange = useCallback((currentLayout: Layout[], allLayouts: Layouts) => {
    // Only update if layouts actually changed (prevent infinite loops)
    setLayouts(prevLayouts => {
      // Quick check: compare stringified versions
      const prevStr = JSON.stringify(prevLayouts)
      const newStr = JSON.stringify(allLayouts)
      
      if (prevStr === newStr) {
        return prevLayouts // No change, return previous to prevent update
      }
      
      // Update only if different
      updateLayout(allLayouts)
      return allLayouts
    })
  }, [updateLayout])

  // Toggle widget visibility
  const handleToggleVisibility = useCallback((widgetId: string) => {
    toggleWidgetVisibility(widgetId)
    setVisibleWidgets(prev => {
      const next = new Set(prev)
      if (next.has(widgetId)) {
        next.delete(widgetId)
      } else {
        next.add(widgetId)
      }
      return next
    })
  }, [toggleWidgetVisibility])

  // Dynamic widget loader - memoize components
  const widgetComponents = useMemo(() => {
    const components: Record<string, React.ComponentType<any>> = {}
    widgets.forEach(widget => {
      const loader = WIDGET_COMPONENTS[widget.id] || 
                    (widget.component && WIDGET_COMPONENTS[widget.component.toLowerCase().replace('widget', '').trim()])
      
      if (loader) {
        components[widget.id] = dynamic(() => loader().then(m => ({ default: m.default })), {
          loading: () => (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ),
          ssr: false
        })
      }
    })
    return components
  }, [widgets])

  // Dynamic widget loader
  const loadWidget = useCallback((widgetId: string, componentName: string) => {
    // Try memoized component first
    if (widgetComponents[widgetId]) {
      return widgetComponents[widgetId]
    }
    
    // Try widget ID first
    let loader = WIDGET_COMPONENTS[widgetId]
    
    // If not found, try component name (lowercase, remove 'Widget' suffix)
    if (!loader && componentName) {
      const normalizedName = componentName.toLowerCase().replace('widget', '').trim()
      loader = WIDGET_COMPONENTS[normalizedName] || WIDGET_COMPONENTS[componentName.toLowerCase()]
    }
    
    // Special case for TasksJobsWidget
    if (!loader && (widgetId === 'jts' || componentName === 'TasksJobsWidget')) {
      loader = WIDGET_COMPONENTS['jts'] || WIDGET_COMPONENTS['tasksjobs']
      console.log(`TasksJobsWidget loader found via special case:`, !!loader)
    }
    
    if (!loader) {
      console.warn(`Widget loader not found for id: ${widgetId}, component: ${componentName}`)
      console.warn(`Available widget keys:`, Object.keys(WIDGET_COMPONENTS))
      return null
    }
    
    const WidgetComponent = dynamic(() => loader().then(m => ({ default: m.default })), {
      loading: () => (
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ),
      ssr: false
    })

    return WidgetComponent
  }, [widgetComponents])

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12" style={{ textAlign: 'left' }}>
      {/* Widget Controls */}
      <div className="mb-4 sm:mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => resetLayout()}
            className="text-xs sm:text-sm"
          >
            Reset Layout
          </Button>
        </div>
      </div>

      {/* Empty State */}
      {visibleWidgetsList.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No widgets available</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
            Total widgets: {widgets.length}, Visible: {visibleWidgets.size}
          </p>
          {widgets.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const allVisible = new Set(widgets.map(w => w.id))
                setVisibleWidgets(allVisible)
                widgets.forEach(w => {
                  if (config.hiddenWidgets?.includes(w.id)) {
                    toggleWidgetVisibility(w.id)
                  }
                })
              }}
              className="mt-4"
            >
              Show All Widgets
            </Button>
          )}
        </div>
      ) : (
        /* Responsive Grid Layout */
        <ResponsiveGridLayout
          className="layout"
          layouts={layouts}
          onLayoutChange={handleLayoutChange}
          breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
          cols={{ lg: 12, md: 12, sm: 12, xs: 12, xxs: 12 }}
          rowHeight={60}
          isDraggable={true}
          isResizable={true}
          draggableHandle=".widget-drag-handle"
          margin={[12, 12]}
          containerPadding={[12, 0]}
          compactType="vertical"
          preventCollision={true}
          autoSize={true}
          measureBeforeMount={true}
          useCSSTransforms={true}
          transformScale={1}
          isBounded={true}
        >
          {visibleWidgetsList.map((widget) => {
            const WidgetComponent = loadWidget(widget.id, widget.component)
            
            if (!WidgetComponent) {
              return (
                <div key={widget.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                  <p className="text-sm text-gray-500">Widget {widget.id} not found</p>
                  <p className="text-xs text-gray-400 mt-1">Component: {widget.component}</p>
                </div>
              )
            }

            return (
              <div 
                key={widget.id} 
                className="bg-transparent h-full"
              >
                <Card className="w-full h-full border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex flex-col shadow-sm hover:shadow-md transition-shadow" style={{ minHeight: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b border-gray-200 dark:border-gray-700 flex-shrink-0" style={{ padding: '8px 12px' }}>
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div className="widget-drag-handle cursor-move p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded flex-shrink-0">
                        <GripVertical className="h-4 w-4 text-gray-400" />
                      </div>
                      <CardTitle className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white truncate">
                        {widget.title}
                      </CardTitle>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleVisibility(widget.id)}
                        className="h-8 w-8 p-0"
                      >
                        {visibleWidgets.has(widget.id) ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent 
                    className="flex-1" 
                    style={{ 
                      minHeight: 'auto', 
                      height: 'auto',
                      flex: '0 0 auto', 
                      display: 'flex', 
                      flexDirection: 'column',
                      padding: '8px 12px 2px 12px', // 2px bottom padding only
                      overflow: 'visible' // Allow content to determine height
                    }}
                    ref={(el) => {
                      if (el) {
                        widgetRefs.current[widget.id] = el
                      }
                    }}
                  >
                    <WidgetErrorBoundary widgetId={widget.id}>
                      <React.Suspense fallback={
                        <div className="flex items-center justify-center h-32">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                      }>
                        {React.createElement(WidgetComponent as React.ComponentType<Record<string, unknown>>, {
                          user,
                          onStateChange: widget.id === 'checkin' ? handleWidgetStateChange : undefined,
                          widgetId: widget.id,
                        })}
                      </React.Suspense>
                    </WidgetErrorBoundary>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </ResponsiveGridLayout>
      )}

      {/* Add react-grid-layout styles with responsive spacing */}
      <style jsx global>{`
        .react-grid-layout {
          position: relative;
          width: 100%;
          text-align: left;
        }
        .react-grid-item {
          transition: all 200ms ease;
          transition-property: left, top, width, height;
          box-sizing: border-box;
        }
        .react-grid-item.cssTransforms {
          transition-property: transform, width, height;
        }
        .react-grid-item.resizing {
          transition: none;
          z-index: 1;
          will-change: width, height;
        }
        .react-grid-item.react-draggable-dragging {
          transition: none;
          z-index: 3;
          will-change: transform;
        }
        .react-grid-item.dropping {
          visibility: hidden;
        }
        .react-grid-item.react-grid-placeholder {
          background: rgb(59, 130, 246);
          opacity: 0.2;
          transition-duration: 100ms;
          z-index: 2;
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
          -o-user-select: none;
          user-select: none;
          border-radius: 0.5rem;
        }
        .react-grid-item > .react-resizable-handle {
          position: absolute;
          width: 20px;
          height: 20px;
          bottom: 0;
          right: 0;
          cursor: se-resize;
        }
        .react-grid-item > .react-resizable-handle::after {
          content: "";
          position: absolute;
          right: 3px;
          bottom: 3px;
          width: 5px;
          height: 5px;
          border-right: 2px solid rgba(0, 0, 0, 0.4);
          border-bottom: 2px solid rgba(0, 0, 0, 0.4);
        }
        
        /* Responsive spacing adjustments - left aligned */
        @media (max-width: 768px) {
          .react-grid-layout {
            padding: 8px 8px 8px 0;
          }
        }
        
        @media (min-width: 769px) and (max-width: 1199px) {
          .react-grid-layout {
            padding: 12px 12px 12px 0;
          }
        }
        
        @media (min-width: 1200px) {
          .react-grid-layout {
            padding: 16px 16px 16px 0;
          }
        }
        
        @media (min-width: 1920px) {
          .react-grid-layout {
            padding: 24px 24px 24px 0;
          }
        }
      `}</style>
    </div>
  )
}

