'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  FileText, 
  Download, 
  Mail, 
  Printer, 
  Share2, 
  ArrowLeft,
  Filter,
  Calendar,
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Package,
  DollarSign,
  MapPin,
  Clock,
  Eye,
  RefreshCw
} from 'lucide-react'

export default function InventoryReports() {
  const [selectedReport, setSelectedReport] = useState('stock-summary')
  const [dateRange, setDateRange] = useState('30days')
  const [reportFormat, setReportFormat] = useState('pdf')

  // Mock reports data
  const reports = [
    {
      id: 'stock-summary',
      name: 'Stock Summary Report',
      description: 'Complete overview of inventory stock levels',
      icon: BarChart3,
      color: 'bg-blue-100 text-blue-800',
      lastGenerated: '2024-01-25',
      frequency: 'Daily'
    },
    {
      id: 'movement-report',
      name: 'Movement Report',
      description: 'Track inventory movement and trends',
      icon: TrendingUp,
      color: 'bg-green-100 text-green-800',
      lastGenerated: '2024-01-24',
      frequency: 'Weekly'
    },
    {
      id: 'value-report',
      name: 'Value Report',
      description: 'Financial analysis of inventory value',
      icon: DollarSign,
      color: 'bg-purple-100 text-purple-800',
      lastGenerated: '2024-01-23',
      frequency: 'Monthly'
    },
    {
      id: 'low-stock',
      name: 'Low Stock Report',
      description: 'Items that need restocking',
      icon: AlertTriangle,
      color: 'bg-red-100 text-red-800',
      lastGenerated: '2024-01-25',
      frequency: 'Daily'
    },
    {
      id: 'category-report',
      name: 'Category Report',
      description: 'Inventory distribution by categories',
      icon: Package,
      color: 'bg-orange-100 text-orange-800',
      lastGenerated: '2024-01-22',
      frequency: 'Weekly'
    },
    {
      id: 'location-report',
      name: 'Location Report',
      description: 'Inventory distribution across locations',
      icon: MapPin,
      color: 'bg-cyan-100 text-cyan-800',
      lastGenerated: '2024-01-21',
      frequency: 'Monthly'
    },
    {
      id: 'supplier-report',
      name: 'Supplier Report',
      description: 'Supplier performance and analysis',
      icon: Clock,
      color: 'bg-indigo-100 text-indigo-800',
      lastGenerated: '2024-01-20',
      frequency: 'Monthly'
    },
    {
      id: 'timeline-report',
      name: 'Timeline Report',
      description: 'Historical inventory changes over time',
      icon: Calendar,
      color: 'bg-pink-100 text-pink-800',
      lastGenerated: '2024-01-19',
      frequency: 'Monthly'
    }
  ]

  const reportData = {
    'stock-summary': {
      title: 'Stock Summary Report - January 2024',
      summary: {
        totalItems: 1350,
        inStock: 1250,
        lowStock: 45,
        outOfStock: 55,
        totalValue: '₹45.2L',
        avgPrice: '₹33.5K',
        categories: 8
      },
      details: [
        { category: 'Electronics', items: 650, value: '₹28.5L', percentage: 48 },
        { category: 'Furniture', items: 400, value: '₹12.8L', percentage: 30 },
        { category: 'Stationery', items: 200, value: '₹2.1L', percentage: 15 },
        { category: 'Office Supplies', items: 100, value: '₹1.8L', percentage: 7 }
      ]
    }
  }

  const getReportIcon = (reportId: string) => {
    const report = reports.find(r => r.id === reportId)
    return report ? report.icon : FileText
  }

  const getReportColor = (reportId: string) => {
    const report = reports.find(r => r.id === reportId)
    return report ? report.color : 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-bold">Inventory Reports</h1>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center text-gray-500">
          <p>Reports content coming soon...</p>
        </div>
      </div>
    </div>
  )
}