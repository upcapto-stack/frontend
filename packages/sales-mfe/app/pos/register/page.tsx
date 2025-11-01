'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft } from 'lucide-react'

export default function RegisterManagementPage() {
  const router = useRouter()
  const [actualCash, setActualCash] = useState('20000')
  const [notes, setNotes] = useState('')
  const [managerName, setManagerName] = useState('')
  const [managerPassword, setManagerPassword] = useState('')

  // Mock data - in real app, fetch from API
  const registerData = {
    isOpen: true,
    registerNumber: '#1',
    shiftStartTime: '15/01/2024 09:00 AM',
    currentTime: '15/01/2024 14:30 PM',
    shiftDuration: '5h 30m',
    openingCash: 5000,
    currentCash: 25000,
    transactions: {
      total: 42,
      totalSales: 45230,
      cash: { amount: 20000, percentage: 44 },
      upi: { amount: 15000, percentage: 33 },
      card: { amount: 10230, percentage: 23 },
    },
    returns: {
      count: 2,
      amount: 1200,
    },
  }

  const expectedCash = registerData.openingCash + registerData.transactions.cash.amount - registerData.returns.amount
  const difference = parseFloat(actualCash) - expectedCash
  const requiresManagerApproval = Math.abs(difference) > 100

  const handleCloseRegister = () => {
    if (requiresManagerApproval && (!managerName || !managerPassword)) {
      alert('Manager approval required for difference > ₹100')
      return
    }

    const closeData = {
      expectedCash,
      actualCash: parseFloat(actualCash),
      difference,
      notes,
      managerApproval: requiresManagerApproval ? {
        name: managerName,
        timestamp: new Date().toISOString(),
      } : null,
    }

    console.log('Closing register:', closeData)
    // TODO: Make API call
    alert('Register closed successfully! Generating report...')
  }

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#F9FAFB]">
        {/* Header Bar */}
        <div className="bg-white border-b border-[#E5E7EB] h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => router.back()}
              className="h-10 w-10"
            >
              <ArrowLeft className="h-5 w-5 text-[#111827]" />
            </Button>
            <h1 className="text-xl font-semibold text-[#111827]">Register Management</h1>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Register Status Card */}
          <Card className={`bg-gradient-to-br ${registerData.isOpen ? 'from-green-500 to-green-600' : 'from-gray-500 to-gray-600'} text-white border-0`}>
            <CardContent className="p-10">
              <div className="text-center">
                <div className="mb-6">
                  <div className="w-32 h-32 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-4">
                    <div className="text-4xl">
                      {registerData.isOpen ? '🟢' : '🔴'}
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold mb-2">
                    REGISTER {registerData.isOpen ? 'OPEN' : 'CLOSED'}
                  </h2>
                </div>
                <div className="space-y-2 text-lg">
                  <p>Register: {registerData.registerNumber}</p>
                  <p>Shift Started: {registerData.shiftStartTime}</p>
                  <p>Current Time: {registerData.currentTime}</p>
                  <p>Shift Duration: {registerData.shiftDuration}</p>
                  <div className="mt-4 pt-4 border-t border-white/30">
                    <p>Opening Cash: ₹{registerData.openingCash.toLocaleString()}</p>
                    <p className="text-2xl font-bold mt-2">
                      Current Cash: ₹{registerData.currentCash.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shift Summary */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg">
            <CardHeader className="border-b border-[#E5E7EB]">
              <CardTitle className="text-lg font-semibold text-[#111827]">Today's Transactions</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[#6B7280]">Total Transactions:</p>
                  <p className="text-2xl font-bold text-[#111827]">{registerData.transactions.total}</p>
                </div>
                <div>
                  <p className="text-sm text-[#6B7280]">Total Sales:</p>
                  <p className="text-2xl font-bold text-[#111827]">₹{registerData.transactions.totalSales.toLocaleString()}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB]">
                <h3 className="text-sm font-semibold text-[#111827] mb-3">Payment Breakdown</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#6B7280]">Cash:</span>
                    <span className="text-sm font-medium text-[#111827]">
                      ₹{registerData.transactions.cash.amount.toLocaleString()} ({registerData.transactions.cash.percentage}%)
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#6B7280]">UPI:</span>
                    <span className="text-sm font-medium text-[#111827]">
                      ₹{registerData.transactions.upi.amount.toLocaleString()} ({registerData.transactions.upi.percentage}%)
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[#6B7280]">Card:</span>
                    <span className="text-sm font-medium text-[#111827]">
                      ₹{registerData.transactions.card.amount.toLocaleString()} ({registerData.transactions.card.percentage}%)
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB]">
                <h3 className="text-sm font-semibold text-[#111827] mb-3">Returns</h3>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Returns Count:</span>
                  <span className="text-sm font-medium text-[#111827]">{registerData.returns.count}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#6B7280]">Return Amount:</span>
                  <span className="text-sm font-medium text-[#111827]">₹{registerData.returns.amount.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Close Register Section */}
          {registerData.isOpen && (
            <Card className="bg-white border border-[#E5E7EB] rounded-lg">
              <CardHeader className="border-b border-[#E5E7EB]">
                <CardTitle className="text-lg font-semibold text-[#111827]">Close Register</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                  <p className="text-sm font-medium text-[#111827] mb-1">Expected Cash: ₹{expectedCash.toLocaleString()}</p>
                  <p className="text-xs text-[#6B7280]">
                    (Opening: ₹{registerData.openingCash.toLocaleString()} + Cash Sales: ₹{registerData.transactions.cash.amount.toLocaleString()} - Returns: ₹{registerData.returns.amount.toLocaleString()})
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-2">
                    Actual Cash Counted:
                  </label>
                  <Input
                    type="number"
                    value={actualCash}
                    onChange={(e) => setActualCash(e.target.value)}
                    placeholder="Enter actual cash amount"
                    className="h-12 text-lg font-semibold"
                  />
                </div>

                <div className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-[#111827]">Difference:</span>
                    <span className={`text-lg font-bold ${difference === 0 ? 'text-green-600' : difference > 0 ? 'text-blue-600' : 'text-red-600'}`}>
                      {difference >= 0 ? '+' : ''}₹{difference.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#111827] mb-2">
                    Notes (Optional):
                  </label>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Enter any notes about the shift..."
                    className="min-h-[80px] border border-[#E5E7EB]"
                  />
                </div>

                {requiresManagerApproval && (
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <p className="text-sm font-medium text-yellow-800 mb-3">
                      Manager Approval Required (Difference > ₹100)
                    </p>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-[#111827] mb-1">
                          Manager Name:
                        </label>
                        <Input
                          type="text"
                          value={managerName}
                          onChange={(e) => setManagerName(e.target.value)}
                          placeholder="Enter manager name"
                          className="h-10"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#111827] mb-1">
                          Manager Password:
                        </label>
                        <Input
                          type="password"
                          value={managerPassword}
                          onChange={(e) => setManagerPassword(e.target.value)}
                          placeholder="Enter manager password"
                          className="h-10"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex space-x-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => router.back()}
                    className="flex-1 h-11"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCloseRegister}
                    className="flex-1 h-11 bg-[#2563EB] text-white"
                  >
                    Close Register & Generate Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Register History */}
          <Card className="bg-white border border-[#E5E7EB] rounded-lg">
            <CardHeader className="border-b border-[#E5E7EB] flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-[#111827]">Previous Shifts</CardTitle>
              <Button variant="ghost" size="sm">
                View All →
              </Button>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-3">
                <div className="p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-sm font-medium text-[#111827]">Date: 14/01/2024</p>
                      <p className="text-sm text-[#6B7280]">Shift: 09:00 AM - 06:00 PM</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-3 text-sm">
                    <div>
                      <p className="text-[#6B7280]">Opening:</p>
                      <p className="font-medium">₹5,000</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">Closing:</p>
                      <p className="font-medium">₹22,000</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">Sales:</p>
                      <p className="font-medium">₹42,500</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">Transactions:</p>
                      <p className="font-medium">38</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="mt-3 w-full">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}



