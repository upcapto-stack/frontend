'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CreditCard, DollarSign, TrendingUp, Calendar } from 'lucide-react'

export default function PaymentsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Payment Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Process and track payments</p>
          </div>
          'use client'

import Layout from '@/components/layout/Layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CreditCard, DollarSign, TrendingUp, Calendar } from 'lucide-react'

export default function PaymentsPage() {
  
  const handleCreditCardclassNamew4h4mr2ProcessPayment = () => {
    console.log('<CreditCard className="w-4 h-4 mr-2" />
            Process Payment clicked');
    // TODO: Implement <CreditCard className="w-4 h-4 mr-2" />
            Process Payment functionality
  };
return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Payment Management</h1>
            <p className="text-gray-600 dark:text-gray-400">Process and track payments</p>
          </div>
          <ButtonclassName="bg-orange-400 hover:bg-orange-600" onClick={handleCreditCardclassNamew4h4mr2ProcessPayment}>
            <CreditCard className="w-4 h-4 mr-2" />
            Process Payment
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total Payments</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹45.2L</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">+18.2% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Pending</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹8.5L</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Awaiting processing</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">This Month</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹12.3L</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">+15.3% growth</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Success Rate</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">98.5%</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Payment success rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Payments</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Latest payment transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white">Payment #PAY-001</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Client payment received</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">₹25,000 • 1 hour ago</p>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>
              </div>
              
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white">Payment #PAY-002</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Vendor payment processing</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">₹15,000 • 3 hours ago</p>
                </div>
                <Badge variant="outline">Processing</Badge>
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
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Total Payments</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹45.2L</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">+18.2% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Pending</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹8.5L</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Awaiting processing</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">This Month</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">₹12.3L</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">+15.3% growth</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-900 dark:text-white">Success Rate</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">98.5%</div>
              <p className="text-xs text-gray-600 dark:text-gray-400">Payment success rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">Recent Payments</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">Latest payment transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-green-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white">Payment #PAY-001</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Client payment received</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">₹25,000 • 1 hour ago</p>
                </div>
                <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>
              </div>
              
              <div className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 dark:text-white">Payment #PAY-002</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Vendor payment processing</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">₹15,000 • 3 hours ago</p>
                </div>
                <Badge variant="outline">Processing</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}