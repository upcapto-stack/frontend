'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search, Clock, Star, Zap, Package, Users, ShoppingCart, BarChart3, Eye, DollarSign, Filter, User, Key, Eye as EyeIcon, Filter as FilterIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, DollarSign as DollarIcon, BarChart3 as BarChartIcon, Clock as ClockIcon, Key as KeyIcon, Zap as ZapIcon, Star as StarIcon } from 'lucide-react'
import { cn } from '../../utils/cn'

interface SearchResult {
  id: string
  title: string
  description: string
  type: 'module' | 'action' | 'data' | 'report'
  icon: React.ComponentType<any>
  href: string
  category: string
  isRecent?: boolean
  isFavorite?: boolean
}

interface GlobalSearchProps {
  isOpen: boolean
  onClose: () => void
}

export default function GlobalSearch({ isOpen, onClose }: GlobalSearchProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [favoriteSearches, setFavoriteSearches] = useState<string[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // Comprehensive search data
  const searchResults: SearchResult[] = [
    // Modules
    {
      id: 'catalog',
      title: 'Catalog Management',
      description: 'Manage products, SKUs, and inventory',
      type: 'module',
      icon: Package,
      href: '/catalog/products',
      category: 'Business Modules'
    },
    {
      id: 'orders',
      title: 'Orders Management',
      description: 'Track and manage customer orders',
      type: 'module',
      icon: ShoppingCart,
      href: '/orders',
      category: 'Business Modules'
    },
    {
      id: 'crm',
      title: 'CRM & Customers',
      description: 'Customer relationship management',
      type: 'module',
      icon: Users,
      href: '/crm/customers',
      category: 'Business Modules'
    },
    {
      id: 'pos',
      title: 'POS Terminal',
      description: 'Point of sale system',
      type: 'module',
      icon: ShoppingCart,
      href: '/pos',
      category: 'Business Modules'
    },
    {
      id: 'analytics',
      title: 'Analytics Dashboard',
      description: 'Business intelligence and reporting',
      type: 'module',
      icon: BarChart3,
      href: '/analytics/dashboard',
      category: 'Analytics'
    },
    {
      id: 'finance',
      title: 'Finance & GST',
      description: 'Financial management and compliance',
      type: 'module',
      icon: DollarSign,
      href: '/finance/invoices',
      category: 'Business Modules'
    },
    
    // Actions
    {
      id: 'create-order',
      title: 'Create New Order',
      description: 'Start a new customer order',
      type: 'action',
      icon: ShoppingCart,
      href: '/pos',
      category: 'Quick Actions'
    },
    {
      id: 'add-product',
      title: 'Add New Product',
      description: 'Add product to catalog',
      type: 'action',
      icon: Package,
      href: '/catalog/products',
      category: 'Quick Actions'
    },
    {
      id: 'new-customer',
      title: 'Add New Customer',
      description: 'Register a new customer',
      type: 'action',
      icon: Users,
      href: '/crm/customers',
      category: 'Quick Actions'
    },
    {
      id: 'generate-report',
      title: 'Generate Report',
      description: 'Create business reports',
      type: 'action',
      icon: BarChart3,
      href: '/analytics/reports',
      category: 'Quick Actions'
    },
    
    // Data Examples
    {
      id: 'customer-john',
      title: 'John Smith',
      description: 'Customer - Premium tier, 5 orders',
      type: 'data',
      icon: Users,
      href: '/crm/customers',
      category: 'Customers'
    },
    {
      id: 'product-sunglasses',
      title: 'Aviator Sunglasses',
      description: 'Product - SKU: SG-AVI-001, Stock: 150',
      type: 'data',
      icon: Package,
      href: '/catalog/products',
      category: 'Products'
    },
    {
      id: 'order-123',
      title: 'Order #ORD-123',
      description: 'Order - ₹2,359.00, Status: Delivered',
      type: 'data',
      icon: ShoppingCart,
      href: '/orders',
      category: 'Orders'
    },
    
    // Reports
    {
      id: 'sales-report',
      title: 'Sales Report',
      description: 'Monthly sales performance',
      type: 'report',
      icon: BarChart3,
      href: '/analytics/reports',
      category: 'Reports'
    },
    {
      id: 'inventory-report',
      title: 'Inventory Report',
      description: 'Stock levels and movement',
      type: 'report',
      icon: Package,
      href: '/analytics/reports',
      category: 'Reports'
    },
    {
      id: 'customer-report',
      title: 'Customer Report',
      description: 'Customer analytics and insights',
      type: 'report',
      icon: Users,
      href: '/analytics/reports',
      category: 'Reports'
    }
  ]

  // Filter results based on query
  const filteredResults = searchResults.filter(result => 
    result.title.toLowerCase().includes(query.toLowerCase()) ||
    result.description.toLowerCase().includes(query.toLowerCase()) ||
    result.category.toLowerCase().includes(query.toLowerCase())
  )

  // Group results by category
  const groupedResults = filteredResults.reduce((acc, result) => {
    if (!acc[result.category]) {
      acc[result.category] = []
    }
    acc[result.category].push(result)
    return acc
  }, {} as Record<string, SearchResult[]>)

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex(prev => Math.min(prev + 1, filteredResults.length - 1))
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex(prev => Math.max(prev - 1, 0))
          break
        case 'Enter':
          e.preventDefault()
          if (filteredResults[selectedIndex]) {
            handleResultClick(filteredResults[selectedIndex])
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
  }, [isOpen, selectedIndex, filteredResults, onClose])

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Handle result click
  const handleResultClick = (result: SearchResult) => {
    router.push(result.href)
    onClose()
    
    // Add to recent searches
    setRecentSearches(prev => {
      const newRecent = [result.title, ...prev.filter(item => item !== result.title)].slice(0, 5)
      localStorage.setItem('global-search-recent', JSON.stringify(newRecent))
      return newRecent
    })
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-start justify-center pt-20">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-2xl w-full max-w-3xl mx-4 border border-white/20">
        {/* Header */}
        <div className="flex items-center px-4 py-3 border-b border-white/20">
          <Search className="h-5 w-5 text-gray-200 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search modules, actions, data, or reports..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-300 dark:placeholder-gray-400"
          />
          <div className="flex items-center space-x-1 text-xs text-gray-200">
            <Search className="h-3 w-3" />
            <span>Search</span>
          </div>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto">
          {Object.keys(groupedResults).length === 0 ? (
            <div className="px-4 py-8 text-center text-gray-200">
              <Search className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>No results found</p>
              <p className="text-sm">Try searching for modules, actions, or data</p>
            </div>
          ) : (
            Object.entries(groupedResults).map(([category, results]) => (
              <div key={category} className="border-b border-gray-100 dark:border-gray-800 last:border-b-0">
                <div className="px-4 py-2 bg-gray-50 dark:bg-gray-800 text-xs font-semibold text-gray-200 uppercase tracking-wide">
                  {category}
                </div>
                {results.map((result, index) => {
                  const globalIndex = filteredResults.indexOf(result)
                  const isSelected = globalIndex === selectedIndex
                  
                  return (
                    <button
                      key={result.id}
                      onClick={() => handleResultClick(result)}
                      className={cn(
                        "w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors",
                        isSelected && "bg-blue-50 dark:bg-blue-900/20 border-r-2 border-blue-500"
                      )}
                    >
                      <div className="flex items-center">
                        <result.icon className="h-5 w-5 text-gray-200 mr-3" />
                        <div className="flex-1">
                          <div className="font-medium text-white">
                            {result.title}
                          </div>
                          <div className="text-sm text-gray-200">
                            {result.description}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {result.isRecent && (
                            <Clock className="h-4 w-4 text-gray-200" />
                          )}
                          {result.isFavorite && (
                            <Star className="h-4 w-4 text-yellow-400" />
                          )}
                          <span className={cn(
                            "text-xs px-2 py-1 rounded-full",
                            result.type === 'module' && "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
                            result.type === 'action' && "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
                            result.type === 'data' && "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400",
                            result.type === 'report' && "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400"
                          )}>
                            {result.type}
                          </span>
                        </div>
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
              <Search className="h-3 w-3" />
              <span>Global Search</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
