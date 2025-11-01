'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calculator, DollarSign, TrendingUp, Calendar } from 'lucide-react'

export default function TaxesPage() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tax Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Calculate and manage taxes</p>
          </div>
          'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calculator, DollarSign, TrendingUp, Calendar } from 'lucide-react'

export default function TaxesPage() {
  
  const handleCalculatorclassNamew4h4mr2CalculateTax = () => {
    console.log('<Calculator className="w-4 h-4 mr-2" />
            Calculate Tax clicked');
    // TODO: Implement <Calculator className="w-4 h-4 mr-2" />
            Calculate Tax functionality
  };
return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tax Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Calculate and manage taxes</p>
          </div>
          <ButtonclassName="bg-orange-400 hover:bg-orange-600" onClick={handleCalculatorclassNamew4h4mr2CalculateTax}>
            <Calculator className="w-4 h-4 mr-2" />
            Calculate Tax
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total Tax</CardTitle>
              <Calculator className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2.8L</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">+12.5% from last quarter</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">GST</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹1.2L</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">18% GST collected</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">TDS</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹45K</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">TDS deducted</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Due Date</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">15</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Days remaining</p>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Tax Calculations</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Recent tax calculations and filings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white">GST Return - March 2024</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Monthly GST filing</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">₹1.2L • Filed 5 days ago</p>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Filed</Badge>
              </div>
              
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white">TDS Return - Q4 2024</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Quarterly TDS filing</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">₹45K • Due in 15 days</p>
                </div>
                <Badge variant="outline">Pending</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total Tax</CardTitle>
              <Calculator className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹2.8L</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">+12.5% from last quarter</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">GST</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹1.2L</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">18% GST collected</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">TDS</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹45K</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">TDS deducted</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Due Date</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">15</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Days remaining</p>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Tax Calculations</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Recent tax calculations and filings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white">GST Return - March 2024</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Monthly GST filing</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">₹1.2L • Filed 5 days ago</p>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Filed</Badge>
              </div>
              
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white">TDS Return - Q4 2024</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Quarterly TDS filing</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">₹45K • Due in 15 days</p>
                </div>
                <Badge variant="outline">Pending</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}