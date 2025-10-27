'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Command, ArrowRight, Clock, Star, Zap, Filter, Key, Filter as FilterIcon, Clock as ClockIcon, Key as KeyIcon, Zap as ZapIcon, Star as StarIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

interface CommandItem {
  id: string
  title: string
  description: string
  icon: React.ComponentType<any>
  category: string
  action: () => void
  keywords: string[]
  isRecent?: boolean
  isFavorite?: boolean
}

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [recentItems, setRecentItems] = useState<string[]>([])
  const [favoriteItems, setFavoriteItems] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // Command items with enterprise organization
  const commandItems: CommandItem[] = [
    // Core Business Modules
    {
      id: 'catalog',
      title: 'Catalog Management',
      description: 'Manage products, SKUs, and inventory',
      icon: Search,
      category: 'Business',
      action: () => router.push('/catalog/products'),
      keywords: ['products', 'catalog', 'inventory', 'sku']
    },
    {
      id: 'orders',
      title: 'Orders Management',
      description: 'Track and manage customer orders',
      icon: ArrowRight,
      category: 'Business',
      action: () => router.push('/orders'),
      keywords: ['orders', 'tracking', 'shipping', 'delivery']
    },
    {
      id: 'inventory',
      title: 'Inventory Management',
      description: 'Stock tracking and warehouse management',
      icon: Search,
      category: 'Business',
      action: () => router.push('/inventory/stock'),
      keywords: ['stock', 'warehouse', 'inventory', 'supply']
    },
    {
      id: 'crm',
      title: 'CRM & Customers',
      description: 'Customer relationship management',
      icon: Star,
      category: 'Business',
      action: () => router.push('/crm/customers'),
      keywords: ['customers', 'crm', 'contacts', 'leads']
    },
    {
      id: 'pos',
      title: 'POS Terminal',
      description: 'Point of sale system',
      icon: Zap,
      category: 'Business',
      action: () => router.push('/pos'),
      keywords: ['pos', 'terminal', 'sales', 'checkout']
    },
    {
      id: 'hr',
      title: 'HR & Attendance',
      description: 'Human resources and attendance tracking',
      icon: Clock,
      category: 'Business',
      action: () => router.push('/hr/attendance'),
      keywords: ['hr', 'attendance', 'employees', 'payroll']
    },
    {
      id: 'finance',
      title: 'Finance & GST',
      description: 'Financial management and GST compliance',
      icon: Star,
      category: 'Business',
      action: () => router.push('/finance/invoices'),
      keywords: ['finance', 'gst', 'invoices', 'billing']
    },
    {
      id: 'analytics',
      title: 'Analytics Dashboard',
      description: 'Business intelligence and reporting',
      icon: Search,
      category: 'Analytics',
      action: () => router.push('/analytics/dashboard'),
      keywords: ['analytics', 'reports', 'dashboard', 'metrics']
    },
    // Quick Actions
    {
      id: 'create-order',
      title: 'Create New Order',
      description: 'Start a new customer order',
      icon: ArrowRight,
      category: 'Quick Actions',
      action: () => router.push('/pos'),
      keywords: ['new', 'order', 'create', 'start']
    },
    {
      id: 'add-product',
      title: 'Add New Product',
      description: 'Add a product to catalog',
      icon: Search,
      category: 'Quick Actions',
      action: () => router.push('/catalog/products'),
      keywords: ['add', 'product', 'new', 'catalog']
    },
    {
      id: 'new-customer',
      title: 'Add New Customer',
      description: 'Register a new customer',
      icon: Star,
      category: 'Quick Actions',
      action: () => router.push('/crm/customers'),
      keywords: ['customer', 'new', 'add', 'register']
    },
    {
      id: 'generate-report',
      title: 'Generate Report',
      description: 'Create business reports',
      icon: Search,
      category: 'Quick Actions',
      action: () => router.push('/analytics/reports'),
      keywords: ['report', 'generate', 'export', 'analytics']
    }
  ]

  // Filter items based on query
  const filteredItems = commandItems.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.description.toLowerCase().includes(query.toLowerCase()) ||
    item.keywords.some(keyword => keyword.toLowerCase().includes(query.toLowerCase()))
  )

  // Group items by category
  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, CommandItem[]>)

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex(prev => Math.min(prev + 1, filteredItems.length - 1))
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex(prev => Math.max(prev - 1, 0))
          break
        case 'Enter':
          e.preventDefault()
          if (filteredItems[selectedIndex]) {
            filteredItems[selectedIndex].action()
            onClose()
          }
          break
        case 'Escape':
          e.preventDefault()
          onClose()
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, selectedIndex, filteredItems, onClose])

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Handle item click
  const handleItemClick = (item: CommandItem) => {
    item.action()
    onClose()
    
    // Add to recent items
    setRecentItems(prev => {
      const newRecent = [item.id, ...prev.filter(id => id !== item.id)].slice(0, 5)
      localStorage.setItem('command-palette-recent', JSON.stringify(newRecent))
      return newRecent
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl w-full max-w-2xl mx-4 border border-white/20">
        {/* Header */}
        <div className="flex items-center px-4 py-3 border-b border-white/20">
          <Search className="h-5 w-5 text-gray-200 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search modules, actions, or data..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-300 dark:placeholder-gray-400"
          />
          <div className="flex items-center space-x-1 text-xs text-gray-200">
            <Command className="h-3 w-3" />
            <span>K</span>
          </div>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {Object.keys(groupedItems).length === 0 ? (
            <div className="px-4 py-8 text-center text-gray-200">
              <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No results found</p>
              <p className="text-sm">Try a different search term</p>
            </div>
          ) : (
            Object.entries(groupedItems).map(([category, items]) => (
              <div key={category} className="border-b border-gray-100 dark:border-gray-800 last:border-b-0">
                <div className="px-4 py-2 bg-gray-50 dark:bg-gray-800 text-xs font-semibold text-gray-200 uppercase tracking-wide">
                  {category}
                </div>
                {items.map((item, index) => {
                  const globalIndex = filteredItems.indexOf(item)
                  const isSelected = globalIndex === selectedIndex
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      className={cn(
                        "w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors",
                        isSelected && "bg-blue-50 dark:bg-blue-900/20 border-r-2 border-blue-500"
                      )}
                    >
                      <div className="flex items-center">
                        <item.icon className="h-5 w-5 text-gray-200 mr-3" />
                        <div className="flex-1">
                          <div className="font-medium text-white">
                            {item.title}
                          </div>
                          <div className="text-sm text-gray-200">
                            {item.description}
                          </div>
                        </div>
                        {item.isRecent && (
                          <Clock className="h-4 w-4 text-gray-200" />
                        )}
                        {item.isFavorite && (
                          <Star className="h-4 w-4 text-yellow-400" />
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 rounded-b-xl">
          <div className="flex items-center justify-between text-xs text-gray-200">
            <div className="flex items-center space-x-4">
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span>⎋ Close</span>
            </div>
            <div className="flex items-center space-x-2">
              <Command className="h-3 w-3" />
              <span>K</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
