'use client'

import { fetchWithBrowserAuth } from '@etelios/shared/lib/fetch-with-browser-auth'
import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import AdminLayout from '../../../../components/layout/AdminLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft,
  Edit,
  Download,
  Printer,
  Calendar,
  DollarSign,
  FileText,
  User,
  Building,
  Loader2
} from 'lucide-react'

interface Contract {
  id: string
  contractNumber: string
  customerName: string
  customerCompany: string
  contractType: string
  status: string
  startDate: string
  endDate: string
  totalValue: number
  amountReceived: number
  amountPending: number
  description: string
  terms?: string
  renewalTerms?: string
  paymentSchedule?: Array<{ date: string; amount: number; status: string }>
}

export default function ContractViewPage() {
  const router = useRouter()
  const params = useParams()
  const contractId = params?.id as string
  const [contract, setContract] = useState<Contract | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchContract = async () => {
      try {
        const response = await fetchWithBrowserAuth(`/api/contracts/${contractId}`)
        const result = await response.json()
        
        if (result.success) {
          setContract(result.data)
        }
      } catch (error) {
        console.error('Error fetching contract:', error)
      } finally {
        setLoading(false)
      }
    }

    if (contractId) {
      fetchContract()
    }
  }, [contractId])

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      Active: 'bg-green-100 text-green-800',
      Pending: 'bg-yellow-100 text-yellow-800',
      Completed: 'bg-blue-100 text-blue-800',
      Cancelled: 'bg-red-100 text-red-800',
      Draft: 'bg-gray-100 text-gray-800'
    }
    return styles[status] || 'bg-gray-100 text-gray-800'
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-[#2563EB]" />
        </div>
      </AdminLayout>
    )
  }

  if (!contract) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center">
          <div className="text-center">
            <p className="text-[#6B7280] mb-4">Contract not found</p>
            <Button onClick={() => router.push('/sales/contracts')}>Back to Contracts</Button>
          </div>
        </div>
      </AdminLayout>
    )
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
            <div>
              <h1 className="text-xl font-semibold text-[#111827]">{contract.contractNumber}</h1>
              <p className="text-sm text-[#6B7280]">Contract Details</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              variant="outline"
              onClick={() => window.print()}
              className="h-10 px-4 border border-[#E5E7EB] rounded-lg"
            >
              <Printer className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button 
              variant="outline"
              onClick={() => router.push(`/sales/contracts/${contractId}/edit`)}
              className="h-10 px-4 border border-[#E5E7EB] rounded-lg"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Contract
            </Button>
          </div>
        </div>

        <div className="p-6 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contract Information */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Contract Information</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Contract Number</p>
                      <p className="text-base font-medium text-[#111827]">{contract.contractNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Status</p>
                      <Badge className={getStatusBadge(contract.status)}>{contract.status}</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Contract Type</p>
                      <p className="text-base font-medium text-[#111827]">{contract.contractType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Total Value</p>
                      <p className="text-base font-semibold text-[#111827]">₹{contract.totalValue.toLocaleString()}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Description</p>
                    <p className="text-base text-[#111827]">{contract.description}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Information */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Customer Name</p>
                    <p className="text-base font-medium text-[#111827]">{contract.customerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Company</p>
                    <p className="text-base font-medium text-[#111827]">{contract.customerCompany}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Schedule */}
              {contract.paymentSchedule && contract.paymentSchedule.length > 0 && (
                <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                  <CardHeader className="border-b border-[#E5E7EB]">
                    <CardTitle className="text-lg font-semibold text-[#111827]">Payment Schedule</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      {contract.paymentSchedule.map((payment, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-[#111827]">
                              {new Date(payment.date).toLocaleDateString()}
                            </p>
                            <Badge className={payment.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                              {payment.status}
                            </Badge>
                          </div>
                          <p className="text-base font-semibold text-[#111827]">₹{payment.amount.toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contract Period */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Contract Period</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Start Date</p>
                    <p className="text-base font-medium text-[#111827]">
                      {new Date(contract.startDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">End Date</p>
                    <p className="text-base font-medium text-[#111827]">
                      {new Date(contract.endDate).toLocaleDateString()}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Financial Summary */}
              <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                <CardHeader className="border-b border-[#E5E7EB]">
                  <CardTitle className="text-lg font-semibold text-[#111827]">Financial Summary</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Total Value</p>
                    <p className="text-xl font-bold text-[#111827]">₹{contract.totalValue.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Amount Received</p>
                    <p className="text-base font-semibold text-green-600">₹{contract.amountReceived.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#6B7280] mb-1">Amount Pending</p>
                    <p className="text-base font-semibold text-yellow-600">₹{contract.amountPending.toLocaleString()}</p>
                  </div>
                  <div className="pt-4 border-t border-[#E5E7EB]">
                    <p className="text-sm text-[#6B7280] mb-1">Completion</p>
                    <div className="w-full bg-[#E5E7EB] rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${(contract.amountReceived / contract.totalValue) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-[#6B7280] mt-1">
                      {Math.round((contract.amountReceived / contract.totalValue) * 100)}% Complete
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Terms & Conditions */}
              {contract.terms && (
                <Card className="bg-white border border-[#E5E7EB] rounded-lg shadow-sm">
                  <CardHeader className="border-b border-[#E5E7EB]">
                    <CardTitle className="text-lg font-semibold text-[#111827]">Terms & Conditions</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <p className="text-sm text-[#111827]">{contract.terms}</p>
                    {contract.renewalTerms && (
                      <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                        <p className="text-sm font-medium text-[#111827] mb-2">Renewal Terms</p>
                        <p className="text-sm text-[#111827]">{contract.renewalTerms}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

