'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Target, DollarSign, TrendingUp, Plus } from 'lucide-react'

export default function CostCenterPage() {
  const router = useRouter()
  const [costCenters] = useState([
    {
      id: 1,
      name: 'Sales Department',
      code: 'SALES-001',
      budget: 500000,
      spent: 450000,
      remaining: 50000,
      status: 'active'
    },
    {
      id: 2,
      name: 'Marketing Department',
      code: 'MKT-001',
      budget: 300000,
      spent: 320000,
      remaining: -20000,
      status: 'over-budget'
    },
    {
      id: 3,
      name: 'IT Department',
      code: 'IT-001',
      budget: 200000,
      spent: 150000,
      remaining: 50000,
      status: 'active'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  const handleAddCostCenter = () => {
    console.log('Adding new cost center')
    alert('Add cost center functionality')
  }

  const handleViewDetails = (id: number) => {
    console.log('Viewing cost center details:', id)
    alert('Cost center details')
  }

  const totalBudget = costCenters.reduce((sum, center) => sum + center.budget, 0)
  const totalSpent = costCenters.reduce((sum, center) => sum + center.spent, 0)
  const totalRemaining = totalBudget - totalSpent

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Target className="h-8 w-8 text-orange-600" />
                Cost Center Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track and manage departmental costs and budgets
              </p>
            </div>
          </div>
          <Button onClick={handleAddCostCenter} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Cost Center
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Cost Centers</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{costCenters.length}</p>
                </div>
                <Target className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Budget</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{(totalBudget / 100000).toFixed(1)}L</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Spent</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{(totalSpent / 100000).toFixed(1)}L</p>
                </div>
                <TrendingUp className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Remaining Budget</p>
                  <p className={`text-2xl font-bold ${totalRemaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{(totalRemaining / 100000).toFixed(1)}L
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cost Centers List */}
        <Card>
          <CardHeader>
            <CardTitle>Cost Centers</CardTitle>
            <CardDescription>
              Department-wise budget tracking and cost analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {costCenters.map((center) => (
                <div key={center.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{center.name}</h3>
                      <Badge 
                        variant={center.status === 'over-budget' ? 'destructive' : 'default'}
                      >
                        {center.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Code: {center.code}</span>
                      <span>Budget: ₹{center.budget.toLocaleString()}</span>
                      <span>Spent: ₹{center.spent.toLocaleString()}</span>
                      <span>Remaining: ₹{center.remaining.toLocaleString()}</span>
                    </div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            center.spent > center.budget ? 'bg-red-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min((center.spent / center.budget) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {((center.spent / center.budget) * 100).toFixed(1)}% of budget used
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewDetails(center.id)}
                    >
                      View Details
                    </Button>
                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Target, DollarSign, TrendingUp, Plus } from 'lucide-react'

export default function CostCenterPage() {
  const router = useRouter()
  const [costCenters] = useState([
    {
      id: 1,
      name: 'Sales Department',
      code: 'SALES-001',
      budget: 500000,
      spent: 450000,
      remaining: 50000,
      status: 'active'
    },
    {
      id: 2,
      name: 'Marketing Department',
      code: 'MKT-001',
      budget: 300000,
      spent: 320000,
      remaining: -20000,
      status: 'over-budget'
    },
    {
      id: 3,
      name: 'IT Department',
      code: 'IT-001',
      budget: 200000,
      spent: 150000,
      remaining: 50000,
      status: 'active'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  const handleAddCostCenter = () => {
    console.log('Adding new cost center')
    alert('Add cost center functionality')
  }

  const handleViewDetails = (id: number) => {
    console.log('Viewing cost center details:', id)
    alert('Cost center details')
  }

  const totalBudget = costCenters.reduce((sum, center) => sum + center.budget, 0)
  const totalSpent = costCenters.reduce((sum, center) => sum + center.spent, 0)
  const totalRemaining = totalBudget - totalSpent

  
  const handleEdit = () => {
    console.log('Edit clicked');
    // TODO: Implement Edit functionality
  };
return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                <Target className="h-8 w-8 text-orange-600" />
                Cost Center Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track and manage departmental costs and budgets
              </p>
            </div>
          </div>
          <Button onClick={handleAddCostCenter} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Cost Center
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Cost Centers</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{costCenters.length}</p>
                </div>
                <Target className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Budget</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{(totalBudget / 100000).toFixed(1)}L</p>
                </div>
                <DollarSign className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Spent</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{(totalSpent / 100000).toFixed(1)}L</p>
                </div>
                <TrendingUp className="h-8 w-8 text-red-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Remaining Budget</p>
                  <p className={`text-2xl font-bold ${totalRemaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{(totalRemaining / 100000).toFixed(1)}L
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cost Centers List */}
        <Card>
          <CardHeader>
            <CardTitle>Cost Centers</CardTitle>
            <CardDescription>
              Department-wise budget tracking and cost analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {costCenters.map((center) => (
                <div key={center.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{center.name}</h3>
                      <Badge 
                        variant={center.status === 'over-budget' ? 'destructive' : 'default'}
                      >
                        {center.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Code: {center.code}</span>
                      <span>Budget: ₹{center.budget.toLocaleString()}</span>
                      <span>Spent: ₹{center.spent.toLocaleString()}</span>
                      <span>Remaining: ₹{center.remaining.toLocaleString()}</span>
                    </div>
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            center.spent > center.budget ? 'bg-red-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min((center.spent / center.budget) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {((center.spent / center.budget) * 100).toFixed(1)}% of budget used
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleViewDetails(center.id)}
                    >
                      View Details
                    </Button>
                    <Buttonvariant="outline" size="sm" onClick={handleEdit}>
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
