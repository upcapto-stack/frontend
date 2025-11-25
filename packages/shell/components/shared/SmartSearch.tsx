'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '../ui/input'
import { Badge } from '../ui/badge'
import { Search, Clock, TrendingUp, Package, Users, ShoppingCart, FileText, Settings, ArrowRight, Command, Plus, User, Key, Settings as SettingsIcon, Plus as PlusIcon, Search as SearchIcon, User as UserIcon, Users as UsersIcon, Package as PackageIcon, ShoppingCart as ShoppingCartIcon, Clock as ClockIcon, Key as KeyIcon, FileText as FileTextIcon } from 'lucide-react'

interface SearchResult {
  id: string
  type: 'product' | 'customer' | 'order' | 'page' | 'action'
  title: string
  subtitle?: string
  icon?: any
  action: () => void
  category?: string
}

interface SmartSearchProps {
  isOpen: boolean
  onClose: () => void
}

export default function SmartSearch({ isOpen, onClose }: SmartSearchProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // Mock search results
  const allResults: SearchResult[] = [
    // Pages
    { id: 'p1', type: 'page', title: 'Products', subtitle: 'Catalog management', icon: Package, action: () => router.push('/catalog/products'), category: 'Pages' },
    { id: 'p2', type: 'page', title: 'Orders', subtitle: 'Order management', icon: ShoppingCart, action: () => router.push('/orders'), category: 'Pages' },
    { id: 'p3', type: 'page', title: 'Customers', subtitle: 'CRM dashboard', icon: Users, action: () => router.push('/crm/customers'), category: 'Pages' },
    { id: 'p4', type: 'page', title: 'Inventory', subtitle: 'Stock management', icon: Package, action: () => router.push('/inventory/stock'), category: 'Pages' },
    { id: 'p5', type: 'page', title: 'Invoices', subtitle: 'Finance & GST', icon: FileText, action: () => router.push('/finance/invoices'), category: 'Pages' },
    
    // Products
    { id: 'pr1', type: 'product', title: 'Aviator Sunglasses', subtitle: 'SUN-AVI-001 • ₹2,999', icon: Package, action: () => router.push('/catalog/products'), category: 'Products' },
    { id: 'pr2', type: 'product', title: 'Wayfarer Black', subtitle: 'EYE-WAY-002 • ₹1,999', icon: Package, action: () => router.push('/catalog/products'), category: 'Products' },
    
    // Customers
    { id: 'c1', type: 'customer', title: 'Rajesh Kumar', subtitle: '+91 98765 43210 • VIP', icon: Users, action: () => router.push('/crm/customers'), category: 'Customers' },
    { id: 'c2', type: 'customer', title: 'Priya Sharma', subtitle: '+91 98765 43211 • Regular', icon: Users, action: () => router.push('/crm/customers'), category: 'Customers' },
    
    // Orders
    { id: 'o1', type: 'order', title: 'ORD-2024-001234', subtitle: 'Rajesh Kumar • ₹7,897', icon: ShoppingCart, action: () => router.push('/orders'), category: 'Orders' },
    
    // Actions
    { id: 'a1', type: 'action', title: 'Create New Product', subtitle: 'Add product to catalog', icon: Plus, action: () => router.push('/catalog/products/new'), category: 'Actions' },
    { id: 'a2', type: 'action', title: 'New Order', subtitle: 'Create order manually', icon: ShoppingCart, action: () => router.push('/orders/new'), category: 'Actions' }
  ]

  const results = query.length > 0 
    ? allResults.filter(r => 
        r.title.toLowerCase().includes(query.toLowerCase()) ||
        r.subtitle?.toLowerCase().includes(query.toLowerCase())
      )
    : allResults.slice(0, 8)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
          e.preventDefault()
          // Open search
        }
        return
      }

      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => Math.max(prev - 1, 0))
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault()
        results[selectedIndex].action()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, results, selectedIndex, onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-200"
        onClick={onClose}
      />

      {/* Search Modal */}
      <div className="fixed top-20 left-1/2 transform -translate-x-1/2 w-full max-w-2xl z-50">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
          {/* Search Input */}
          <div className="p-4 border-b border-white/20">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-200" />
              <Input
                ref={inputRef}
                placeholder="Search products, customers, orders, pages..."
                className="pl-12 pr-12 h-14 text-lg border-0 focus:ring-0 bg-transparent"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSelectedIndex(0)
                }}
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  <Command className="h-3 w-3 mr-1" />K
                </Badge>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="max-h-96 overflow-y-auto">
            {results.length === 0 ? (
              <div className="p-8 text-center text-gray-200">
                <Search className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No results found for &quot;{query}&quot;</p>
              </div>
            ) : (
              <div>
                {Object.entries(
                  results.reduce((acc, result) => {
                    const cat = result.category || 'Other'
                    if (!acc[cat]) acc[cat] = []
                    acc[cat].push(result)
                    return acc
                  }, {} as Record<string, SearchResult[]>)
                ).map(([category, categoryResults]) => (
                  <div key={category}>
                    <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 border-b border-white/20">
                      <h3 className="text-xs font-semibold text-gray-200 uppercase">{category}</h3>
                    </div>
                    <div>
                      {categoryResults.map((result, idx) => {
                        const globalIndex = results.indexOf(result)
                        const isSelected = selectedIndex === globalIndex
                        const Icon = result.icon

                        return (
                          <div
                            key={result.id}
                            className={`px-4 py-3 cursor-pointer transition-colors ${
                              isSelected 
                                ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20' 
                                : 'hover:bg-white/10/50'
                            }`}
                            onClick={() => {
                              result.action()
                              onClose()
                            }}
                            onMouseEnter={() => setSelectedIndex(globalIndex)}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                {Icon && (
                                  <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white">
                                    <Icon className="h-4 w-4" />
                                  </div>
                                )}
                                <div>
                                  <h4 className="font-semibold text-sm text-white">{result.title}</h4>
                                  {result.subtitle && (
                                    <p className="text-xs text-gray-200">{result.subtitle}</p>
                                  )}
                                </div>
                              </div>
                              {isSelected && (
                                <ArrowRight className="h-4 w-4 text-blue-400" />
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-white/20 bg-gray-50 dark:bg-gray-900">
            <div className="flex items-center justify-between text-xs text-gray-200">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 bg-gray-600 rounded">↑</kbd>
                  <kbd className="px-2 py-1 bg-gray-600 rounded">↓</kbd>
                  <span>Navigate</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 bg-gray-600 rounded">↵</kbd>
                  <span>Select</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 bg-gray-600 rounded">Esc</kbd>
                  <span>Close</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                <span>{results.length} results</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
