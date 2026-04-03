'use client'

import { useState, useEffect } from 'react'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, Folder, FolderOpen, Tag, ChevronRight, ChevronDown, Filter, ArrowRight, CheckCircle, AlertTriangle, Clock, X, Settings, Layers } from 'lucide-react'

interface Category {
  id: string
  name: string
  description: string
  parentId: string | null
  level: number
  path: string
  isActive: boolean
  itemCount: number
  subcategoryCount: number
  attributes: CategoryAttribute[]
  createdDate: string
  lastModified: string
  color: string
  icon: string
}

interface CategoryAttribute {
  id: string
  name: string
  type: 'text' | 'number' | 'boolean' | 'select' | 'date'
  required: boolean
  options?: string[]
  defaultValue?: any
}

export default function CategoriesManagement() {
  const [categories, setCategories] = useState<Category[]>([])
  const [expandedCategories, setExpandedCategories] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [viewMode, setViewMode] = useState<'tree' | 'list'>('tree')

  // Mock data
  useEffect(() => {
    const mockCategories: Category[] = [
      {
        id: '1',
        name: 'Electronics',
        description: 'Electronic devices and components',
        parentId: null,
        level: 0,
        path: 'Electronics',
        isActive: true,
        itemCount: 150,
        subcategoryCount: 5,
        attributes: [
          { id: '1', name: 'Brand', type: 'text', required: true },
          { id: '2', name: 'Model', type: 'text', required: true },
          { id: '3', name: 'Warranty', type: 'select', required: false, options: ['1 Year', '2 Years', '3 Years', '5 Years'] }
        ],
        createdDate: '2023-01-01',
        lastModified: '2024-01-15',
        color: '#3B82F6',
        icon: '💻'
      },
      {
        id: '2',
        name: 'Computers',
        description: 'Desktop and laptop computers',
        parentId: '1',
        level: 1,
        path: 'Electronics > Computers',
        isActive: true,
        itemCount: 45,
        subcategoryCount: 3,
        attributes: [
          { id: '4', name: 'Processor', type: 'text', required: true },
          { id: '5', name: 'RAM', type: 'select', required: true, options: ['4GB', '8GB', '16GB', '32GB'] },
          { id: '6', name: 'Storage', type: 'select', required: true, options: ['128GB', '256GB', '512GB', '1TB'] }
        ],
        createdDate: '2023-01-02',
        lastModified: '2024-01-10',
        color: '#10B981',
        icon: '🖥️'
      },
      {
        id: '3',
        name: 'Laptops',
        description: 'Portable computers',
        parentId: '2',
        level: 2,
        path: 'Electronics > Computers > Laptops',
        isActive: true,
        itemCount: 25,
        subcategoryCount: 0,
        attributes: [
          { id: '7', name: 'Screen Size', type: 'select', required: true, options: ['13"', '14"', '15"', '17"'] },
          { id: '8', name: 'Battery Life', type: 'number', required: false },
          { id: '9', name: 'Weight', type: 'number', required: false }
        ],
        createdDate: '2023-01-03',
        lastModified: '2024-01-08',
        color: '#F59E0B',
        icon: '💻'
      },
      {
        id: '4',
        name: 'Desktops',
        description: 'Desktop computers',
        parentId: '2',
        level: 2,
        path: 'Electronics > Computers > Desktops',
        isActive: true,
        itemCount: 20,
        subcategoryCount: 0,
        attributes: [
          { id: '10', name: 'Form Factor', type: 'select', required: true, options: ['Tower', 'Mini', 'All-in-One'] },
          { id: '11', name: 'Graphics Card', type: 'text', required: false }
        ],
        createdDate: '2023-01-04',
        lastModified: '2024-01-05',
        color: '#8B5CF6',
        icon: '🖥️'
      },
      {
        id: '5',
        name: 'Mobile Phones',
        description: 'Smartphones and mobile devices',
        parentId: '1',
        level: 1,
        path: 'Electronics > Mobile Phones',
        isActive: true,
        itemCount: 60,
        subcategoryCount: 2,
        attributes: [
          { id: '12', name: 'OS', type: 'select', required: true, options: ['iOS', 'Android', 'Other'] },
          { id: '13', name: 'Screen Size', type: 'number', required: true },
          { id: '14', name: 'Camera', type: 'text', required: false }
        ],
        createdDate: '2023-01-05',
        lastModified: '2024-01-12',
        color: '#EF4444',
        icon: '📱'
      },
      {
        id: '6',
        name: 'Office Supplies',
        description: 'Office equipment and supplies',
        parentId: null,
        level: 0,
        path: 'Office Supplies',
        isActive: true,
        itemCount: 200,
        subcategoryCount: 4,
        attributes: [
          { id: '15', name: 'Brand', type: 'text', required: false },
          { id: '16', name: 'Color', type: 'select', required: false, options: ['Black', 'Blue', 'Red', 'Green', 'Other'] }
        ],
        createdDate: '2023-01-06',
        lastModified: '2024-01-14',
        color: '#6B7280',
        icon: '📋'
      },
      {
        id: '7',
        name: 'Stationery',
        description: 'Writing and office supplies',
        parentId: '6',
        level: 1,
        path: 'Office Supplies > Stationery',
        isActive: true,
        itemCount: 80,
        subcategoryCount: 0,
        attributes: [
          { id: '17', name: 'Type', type: 'select', required: true, options: ['Pen', 'Pencil', 'Marker', 'Highlighter'] },
          { id: '18', name: 'Ink Color', type: 'select', required: false, options: ['Black', 'Blue', 'Red', 'Green'] }
        ],
        createdDate: '2023-01-07',
        lastModified: '2024-01-13',
        color: '#84CC16',
        icon: '✏️'
      }
    ]
    setCategories(mockCategories)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
  }

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  const handleSelectCategory = (id: string) => {
    setSelectedCategories(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedCategories.length === categories.length) {
      setSelectedCategories([])
    } else {
      setSelectedCategories(categories.map(category => category.id))
    }
  }

  const handleDeleteCategory = (id: string) => {
    if (confirm('Are you sure you want to delete this category? This will also delete all subcategories.')) {
      setCategories(prev => prev.filter(category => category.id !== id))
    }
  }

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category)
    setShowAddForm(true)
  }

  const getChildCategories = (parentId: string | null) => {
    return categories.filter(cat => cat.parentId === parentId)
  }

  const getRootCategories = () => {
    return categories.filter(cat => cat.parentId === null)
  }

  const filteredCategories = categories.filter(category => {
    return category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           category.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
           category.path.toLowerCase().includes(searchTerm.toLowerCase())
  })

  const renderCategoryTree = (parentId: string | null, level: number = 0) => {
    const childCategories = getChildCategories(parentId)
    
    return childCategories.map(category => {
      const hasChildren = getChildCategories(category.id).length > 0
      const isExpanded = expandedCategories.includes(category.id)
      const isSelected = selectedCategories.includes(category.id)
      
      return (
        <div key={category.id} className="select-none">
          <div 
            className={`flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer ${
              isSelected ? 'bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800' : ''
            }`}
            style={{ paddingLeft: `${level * 20 + 12}px` }}
          >
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => handleSelectCategory(category.id)}
              className="rounded border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 focus:ring-blue-500"
            />
            
            {hasChildren ? (
              <button
                onClick={() => toggleCategory(category.id)}
                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors"
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                )}
              </button>
            ) : (
              <div className="w-6" />
            )}
            
            <div className="flex items-center gap-3 flex-1">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: category.color + '20' }}>
                {category.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-gray-900 dark:text-white">{category.name}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    category.isActive ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                  }`}>
                    {category.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{category.description}</p>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-xs text-gray-400 dark:text-gray-500">{category.itemCount} items</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">{category.subcategoryCount} subcategories</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500">{category.attributes.length} attributes</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEditCategory(category)}
                className="p-2 text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                title="Edit"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDeleteCategory(category.id)}
                className="p-2 text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          {hasChildren && isExpanded && (
            <div className="ml-4">
              {renderCategoryTree(category.id, level + 1)}
            </div>
          )}
        </div>
      )
    })
  }

  const renderCategoryList = () => {
    return filteredCategories.map(category => {
      const isSelected = selectedCategories.includes(category.id)
      
      return (
        <tr key={category.id} className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${isSelected ? 'bg-blue-50 dark:bg-blue-900/30' : ''}`}>
          <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => handleSelectCategory(category.id)}
              className="rounded border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 focus:ring-blue-500"
            />
          </td>
          <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg" style={{ backgroundColor: category.color + '20' }}>
                {category.icon}
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">{category.name}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{category.path}</div>
              </div>
            </div>
          </td>
          <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
            <div className="text-sm text-gray-900 dark:text-white">{category.description}</div>
          </td>
          <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
              category.isActive ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
            }`}>
              {category.isActive ? 'Active' : 'Inactive'}
            </span>
          </td>
          <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{category.itemCount}</td>
          <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{category.subcategoryCount}</td>
          <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{category.attributes.length}</td>
          <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleEditCategory(category)}
                className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 p-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20"
                title="Edit"
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDeleteCategory(category.id)}
                className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </td>
        </tr>
      )
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Page Header - No duplicate header as layout already has one */}
      <div className="px-4 sm:px-6 py-4 sm:py-6 mb-4 sm:mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center shadow-lg flex-shrink-0">
              <Folder className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white truncate">Categories Management</h1>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">Organize inventory with hierarchical categories</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
            </button>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors text-sm sm:text-base"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Category</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 pb-4 sm:pb-6 space-y-4 sm:space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Categories</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{categories.length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-500 dark:bg-blue-600 rounded-lg flex items-center justify-center">
                <Folder className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Categories</p>
                <p className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">{categories.filter(c => c.isActive).length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 dark:bg-green-600 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Items</p>
                <p className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">{categories.reduce((sum, c) => sum + c.itemCount, 0)}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-500 dark:bg-purple-600 rounded-lg flex items-center justify-center">
                <Tag className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Root Categories</p>
                <p className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">{getRootCategories().length}</p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-500 dark:bg-orange-600 rounded-lg flex items-center justify-center">
                <Layers className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Categories Management */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
          <div className="px-3 sm:px-4 lg:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">Categories</h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 sm:gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('tree')}
                    className={`px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-colors ${
                      viewMode === 'tree' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <span className="hidden sm:inline">Tree View</span>
                    <span className="sm:hidden">Tree</span>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`px-2 sm:px-3 py-1 rounded text-xs sm:text-sm transition-colors ${
                      viewMode === 'list' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <span className="hidden sm:inline">List View</span>
                    <span className="sm:hidden">List</span>
                  </button>
                </div>
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm">
                  <Filter className="w-4 h-4" />
                  <span className="hidden sm:inline">Filter</span>
                </button>
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm">
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">Export</span>
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-4 sm:p-6">
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-5 h-5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search categories..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Categories Display */}
            {viewMode === 'tree' ? (
              <div className="space-y-1">
                {getRootCategories().map(category => renderCategoryTree(category.id))}
              </div>
            ) : (
              <div className="overflow-x-auto -mx-4 sm:mx-0">
                <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                  <div className="overflow-hidden">
                    <table className="w-full min-w-[640px] divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-900/50">
                    <tr>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        <input
                          type="checkbox"
                          checked={selectedCategories.length === categories.length}
                          onChange={handleSelectAll}
                          className="rounded border-gray-300 dark:border-gray-600 text-blue-600 dark:text-blue-400 focus:ring-blue-500"
                        />
                      </th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Description</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Items</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Subcategories</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Attributes</th>
                      <th className="px-4 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {renderCategoryList()}
                  </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Bulk Actions */}
            {selectedCategories.length > 0 && (
              <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <span className="text-sm font-medium text-blue-900 dark:text-blue-200">
                    {selectedCategories.length} categories selected
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3 py-1 bg-blue-600 dark:bg-blue-500 text-white rounded text-sm hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors">
                      Export
                    </button>
                    <button className="px-3 py-1 bg-green-600 dark:bg-green-500 text-white rounded text-sm hover:bg-green-700 dark:hover:bg-green-600 transition-colors">
                      Update
                    </button>
                    <button className="px-3 py-1 bg-red-600 dark:bg-red-500 text-white rounded text-sm hover:bg-red-700 dark:hover:bg-red-600 transition-colors">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Add/Edit Category Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {editingCategory ? 'Edit Category' : 'Add New Category'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingCategory(null)
                  }}
                  className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue={editingCategory?.name || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter category name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Parent Category</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select Parent Category</option>
                    {getRootCategories().map(category => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                  <textarea
                    rows={3}
                    defaultValue={editingCategory?.description || ''}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter category description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Color</label>
                  <div className="flex gap-2">
                    {['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#6B7280'].map(color => (
                      <button
                        key={color}
                        className="w-8 h-8 rounded-lg border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Icon</label>
                  <div className="flex gap-2">
                    {['💻', '📱', '🖥️', '📋', '✏️', '📦'].map(icon => (
                      <button
                        key={icon}
                        className="w-8 h-8 rounded-lg border border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 flex items-center justify-center text-lg"
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
                  <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="mt-6 flex flex-col sm:flex-row justify-end gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingCategory(null)
                  }}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors">
                  {editingCategory ? 'Update Category' : 'Add Category'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
