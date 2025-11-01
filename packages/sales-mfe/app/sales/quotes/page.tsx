'use client'

import { useState } from 'react'
import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useRouter } from 'next/navigation'
import { ShoppingCart, TrendingUp, DollarSign, Calendar, ArrowLeft, Plus, Eye, Trash2, FileText } from 'lucide-react'

interface Quote {
  id: string
  quoteNumber: string
  customerName: string
  description: string
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired'
  totalAmount: number
  createdAt: string
  validUntil: string
}

export default function QuotesPage() {
  const router = useRouter()
  
  const [quotes, setQuotes] = useState<Quote[]>([
    {
      id: '1',
      quoteNumber: 'QUO-001',
      customerName: 'Raj Kumar',
      description: 'Bulk order for optical frames',
      status: 'sent',
      totalAmount: 45000,
      createdAt: '2 hours ago',
      validUntil: '2024-02-15'
    },
    {
      id: '2',
      quoteNumber: 'QUO-002',
      customerName: 'Priya Sharma',
      description: 'Premium lens package',
      status: 'accepted',
      totalAmount: 125000,
      createdAt: '1 day ago',
      validUntil: '2024-02-20'
    },
    {
      id: '3',
      quoteNumber: 'QUO-003',
      customerName: 'Amit Patel',
      description: 'Standard optical equipment',
      status: 'draft',
      totalAmount: 28000,
      createdAt: '3 days ago',
      validUntil: '2024-02-18'
    },
    {
      id: '4',
      quoteNumber: 'QUO-004',
      customerName: 'Sneha Reddy',
      description: 'Custom prescription frames',
      status: 'rejected',
      totalAmount: 75000,
      createdAt: '1 week ago',
      validUntil: '2024-02-10'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  const handleAddQuotes = () => {
    router.push('/sales/quotes/create')
  }

  const handleViewQuote = (quoteId: string) => {
    router.push(`/sales/quotes/${quoteId}`)
  }

  const handleDeleteQuote = (quoteId: string) => {
    if (confirm('Are you sure you want to delete this quote?')) {
      setQuotes(quotes.filter(quote => quote.id !== quoteId))
    }
  }

  const getStatusBadge = (status: Quote['status']) => {
    const statusConfig = {
      draft: { label: 'Draft', className: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200' },
      sent: { label: 'Sent', className: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
      accepted: { label: 'Accepted', className: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
      rejected: { label: 'Rejected', className: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
      expired: { label: 'Expired', className: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' }
    }
    const config = statusConfig[status]
    return <Badge className={config.className}>{config.label}</Badge>
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={handleBack}
              className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900 dark:border-orange-400 dark:text-orange-400"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-black dark:text-white">Quotes</h1>
              <p className="text-gray-600 dark:text-gray-300">Sales management and tracking</p>
            </div>
          </div>
          <Button 
            className="bg-orange-400 hover:bg-orange-600 dark:bg-orange-500 dark:hover:bg-orange-600 text-white"
            onClick={handleAddQuotes}
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Quotes
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Total Quotes</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">1,234</div>
              <p className="text-xs text-gray-600 dark:text-gray-300">+12% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Active</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">856</div>
              <p className="text-xs text-gray-600 dark:text-gray-300">69% of total</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">This Month</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">89</div>
              <p className="text-xs text-gray-600 dark:text-gray-300">+23% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-black dark:text-white">Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-black dark:text-white">$45,230</div>
              <p className="text-xs text-gray-600 dark:text-gray-300">+15.3% growth</p>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-black dark:text-white">Recent Quotes</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-300">Latest quotes entries</CardDescription>
          </CardHeader>
          <CardContent>
            {quotes.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-300">No quotes found. Create your first quote!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {quotes.map((quote) => (
                  <div 
                    key={quote.id} 
                    className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <FileText className="w-5 h-5 text-orange-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-medium text-black dark:text-white">{quote.quoteNumber}</h3>
                        {getStatusBadge(quote.status)}
                      </div>
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{quote.customerName}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{quote.description}</p>
                      <div className="flex items-center space-x-4 mt-2">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          <DollarSign className="w-3 h-3 inline mr-1" />
                          ₹{quote.totalAmount.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Created {quote.createdAt}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Valid until: {quote.validUntil}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewQuote(quote.id)}
                        className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900 dark:border-orange-400 dark:text-orange-400"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteQuote(quote.id)}
                        className="border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 dark:border-red-400 dark:text-red-400"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}