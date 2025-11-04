'use client'

import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ArrowLeft, Users, DollarSign, Calendar, Loader2 } from 'lucide-react'

interface Employee {
  id: number
  name: string
  position: string
  basicSalary: number
  allowances: number
  deductions: number
  netSalary: number
  status: 'paid' | 'pending'
}

export default function PayrollPage() {
  const router = useRouter()
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: 1,
      name: 'Rajesh Kumar',
      position: 'Software Engineer',
      basicSalary: 50000,
      allowances: 10000,
      deductions: 5000,
      netSalary: 55000,
      status: 'paid'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      position: 'Marketing Manager',
      basicSalary: 60000,
      allowances: 12000,
      deductions: 6000,
      netSalary: 66000,
      status: 'pending'
    },
    {
      id: 3,
      name: 'Vikram Singh',
      position: 'Sales Executive',
      basicSalary: 40000,
      allowances: 8000,
      deductions: 4000,
      netSalary: 44000,
      status: 'paid'
    }
  ])

  const [processingPayroll, setProcessingPayroll] = useState(false)
  const [payingEmployeeId, setPayingEmployeeId] = useState<number | null>(null)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
  const [confirmMessage, setConfirmMessage] = useState('')

  // Calculate dynamic stats
  const stats = useMemo(() => {
    const totalEmployees = employees.length
    const paidCount = employees.filter(emp => emp.status === 'paid').length
    const pendingCount = employees.filter(emp => emp.status === 'pending').length
    const totalPayroll = employees.reduce((sum, emp) => sum + emp.netSalary, 0)
    
    return {
      totalEmployees,
      paidCount,
      pendingCount,
      totalPayroll
    }
  }, [employees])

  const handleBack = () => {
    router.back()
  }

  const requestConfirmation = (message: string, action: () => void) => {
    setConfirmMessage(message)
    setPendingAction(() => action)
    setShowConfirmDialog(true)
  }

  const executeConfirmedAction = () => {
    if (pendingAction) {
      pendingAction()
    }
    setShowConfirmDialog(false)
    setPendingAction(null)
    setConfirmMessage('')
  }

  const handleProcessPayroll = async () => {
    const pendingEmployees = employees.filter(emp => emp.status === 'pending')
    
    if (pendingEmployees.length === 0) {
      alert('All employees have already been paid!')
      return
    }

    const totalAmount = pendingEmployees.reduce((sum, emp) => sum + emp.netSalary, 0)
    const message = `Process payroll for ${pendingEmployees.length} pending employee(s)? Total amount: ₹${totalAmount.toLocaleString()}`
    
    requestConfirmation(message, async () => {
      setProcessingPayroll(true)
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Update all pending employees to paid
        setEmployees(prevEmployees =>
          prevEmployees.map(emp =>
            emp.status === 'pending' ? { ...emp, status: 'paid' as const } : emp
          )
        )
        
        alert(`Successfully processed payroll for ${pendingEmployees.length} employee(s)!`)
      } catch (error) {
        console.error('Error processing payroll:', error)
        alert('Failed to process payroll. Please try again.')
      } finally {
        setProcessingPayroll(false)
      }
    })
  }

  const handlePayEmployee = async (id: number) => {
    const employee = employees.find(emp => emp.id === id)
    if (!employee || employee.status === 'paid') {
      return
    }

    const message = `Process payment for ${employee.name}? Amount: ₹${employee.netSalary.toLocaleString()}`
    
    requestConfirmation(message, async () => {
      setPayingEmployeeId(id)
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        // Update employee status to paid
        setEmployees(prevEmployees =>
          prevEmployees.map(emp =>
            emp.id === id ? { ...emp, status: 'paid' as const } : emp
          )
        )
        
        alert(`Payment processed successfully for ${employee.name}!`)
      } catch (error) {
        console.error('Error processing payment:', error)
        alert('Failed to process payment. Please try again.')
      } finally {
        setPayingEmployeeId(null)
      }
    })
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
          <Button 
            onClick={handleProcessPayroll} 
            className="flex items-center gap-2"
            disabled={processingPayroll || stats.pendingCount === 0}
          >
            {processingPayroll ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <DollarSign className="h-4 w-4" />
                Process Payroll
              </>
            )}
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Employees</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalEmployees}</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.paidCount}</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.pendingCount}</p>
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
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">₹{stats.totalPayroll.toLocaleString()}</p>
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
                  <div>
                    <Button
                      onClick={() => handlePayEmployee(employee.id)}
                      variant={employee.status === 'paid' ? 'outline' : 'default'}
                      disabled={employee.status === 'paid' || payingEmployeeId === employee.id || processingPayroll}
                    >
                      {payingEmployeeId === employee.id ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : employee.status === 'paid' ? (
                        'Paid'
                      ) : (
                        'Pay Now'
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Action</DialogTitle>
            <DialogDescription>
              {confirmMessage}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
              disabled={processingPayroll || payingEmployeeId !== null}
            >
              Cancel
            </Button>
            <Button
              onClick={executeConfirmedAction}
              disabled={processingPayroll || payingEmployeeId !== null}
            >
              {processingPayroll || payingEmployeeId !== null ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                'Confirm'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}