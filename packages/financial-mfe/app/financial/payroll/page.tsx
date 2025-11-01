'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, DollarSign, Calendar } from 'lucide-react'

export default function PayrollPage() {
  const router = useRouter()
  const [employees] = useState([
    {
      id: 1,
      name: 'John Doe',
      position: 'Software Engineer',
      basicSalary: 50000,
      allowances: 10000,
      deductions: 5000,
      netSalary: 55000,
      status: 'paid'
    },
    {
      id: 2,
      name: 'Jane Smith',
      position: 'Marketing Manager',
      basicSalary: 60000,
      allowances: 12000,
      deductions: 6000,
      netSalary: 66000,
      status: 'pending'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      position: 'Sales Executive',
      basicSalary: 40000,
      allowances: 8000,
      deductions: 4000,
      netSalary: 44000,
      status: 'paid'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  const handleProcessPayroll = () => {
    console.log('Processing payroll for all employees')
    alert('Payroll processed successfully!')
  }

  const handlePayEmployee = (id: number) => {
    console.log('Paying employee:', id)
    alert('Employee payment processed!')
  }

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
                <Users className="h-8 w-8 text-blue-600" />
                Payroll Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage employee payroll and salary processing
              </p>
            </div>
          </div>
          <Button onClick={handleProcessPayroll} className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Process Payroll
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Employees</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">3</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Paid This Month</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">2</p>
                </div>
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">1</p>
                </div>
                <Calendar className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Payroll</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹1,65,000</p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Employees List */}
        <Card>
          <CardHeader>
            <CardTitle>Employee Payroll</CardTitle>
            <CardDescription>
              Current month payroll status for all employees
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {employees.map((employee) => (
                <div key={employee.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{employee.name}</h3>
                      <Badge 
                        variant={employee.status === 'paid' ? 'default' : 'secondary'}
                      >
                        {employee.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Position: {employee.position}</span>
                      <span>Basic: ₹{employee.basicSalary.toLocaleString()}</span>
                      <span>Allowances: ₹{employee.allowances.toLocaleString()}</span>
                      <span>Deductions: ₹{employee.deductions.toLocaleString()}</span>
                      <span>Net: ₹{employee.netSalary.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, DollarSign, Calendar } from 'lucide-react'

export default function PayrollPage() {
  const router = useRouter()
  const [employees] = useState([
    {
      id: 1,
      name: 'John Doe',
      position: 'Software Engineer',
      basicSalary: 50000,
      allowances: 10000,
      deductions: 5000,
      netSalary: 55000,
      status: 'paid'
    },
    {
      id: 2,
      name: 'Jane Smith',
      position: 'Marketing Manager',
      basicSalary: 60000,
      allowances: 12000,
      deductions: 6000,
      netSalary: 66000,
      status: 'pending'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      position: 'Sales Executive',
      basicSalary: 40000,
      allowances: 8000,
      deductions: 4000,
      netSalary: 44000,
      status: 'paid'
    }
  ])

  const handleBack = () => {
    router.back()
  }

  const handleProcessPayroll = () => {
    console.log('Processing payroll for all employees')
    alert('Payroll processed successfully!')
  }

  const handlePayEmployee = (id: number) => {
    console.log('Paying employee:', id)
    alert('Employee payment processed!')
  }

  
  const handleViewDetails = () => {
    console.log('View Details clicked');
    // TODO: Implement View Details functionality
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
                <Users className="h-8 w-8 text-blue-600" />
                Payroll Management
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Manage employee payroll and salary processing
              </p>
            </div>
          </div>
          <Button onClick={handleProcessPayroll} className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Process Payroll
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Employees</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">3</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Paid This Month</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">2</p>
                </div>
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">1</p>
                </div>
                <Calendar className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Payroll</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹1,65,000</p>
                </div>
                <DollarSign className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Employees List */}
        <Card>
          <CardHeader>
            <CardTitle>Employee Payroll</CardTitle>
            <CardDescription>
              Current month payroll status for all employees
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {employees.map((employee) => (
                <div key={employee.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-semibold">{employee.name}</h3>
                      <Badge 
                        variant={employee.status === 'paid' ? 'default' : 'secondary'}
                      >
                        {employee.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Position: {employee.position}</span>
                      <span>Basic: ₹{employee.basicSalary.toLocaleString()}</span>
                      <span>Allowances: ₹{employee.allowances.toLocaleString()}</span>
                      <span>Deductions: ₹{employee.deductions.toLocaleString()}</span>
                      <span>Net: ₹{employee.netSalary.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Buttonvariant="outline" size="sm" onClick={handleViewDetails}>
                      View Details
                    </Button>
                    {employee.status === 'pending' && (
                      <Button 
                        size="sm" 
                        onClick={() => handlePayEmployee(employee.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Pay Now
                      </Button>
                    )}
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

                    {employee.status === 'pending' && (
                      <Button 
                        size="sm" 
                        onClick={() => handlePayEmployee(employee.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Pay Now
                      </Button>
                    )}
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
