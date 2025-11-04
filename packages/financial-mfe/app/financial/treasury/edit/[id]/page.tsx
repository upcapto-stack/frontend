'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Save, PiggyBank } from 'lucide-react'

interface TreasuryItemForm {
  title: string
  type: 'investment' | 'deposit' | 'loan' | 'bond' | 'equity'
  amount: string
  maturityDate: string
  interestRate: string
  status: 'active' | 'matured' | 'pending' | 'cancelled'
  description: string
  institution: string
  nextReview: string
}

// Mock data - in a real app, this would come from an API
const mockTreasuryItems = [
  {
    id: '1',
    title: 'Fixed Deposit - HDFC Bank',
    type: 'deposit' as const,
    amount: '₹50,00,000',
    maturityDate: '2024-06-15',
    interestRate: '7.5%',
    status: 'active' as const,
    description: '12-month fixed deposit with HDFC Bank',
    institution: 'HDFC Bank',
    lastUpdated: '2024-01-15',
    nextReview: '2024-02-15',
    return: '₹3,75,000'
  },
  {
    id: '2',
    title: 'Government Securities',
    type: 'bond' as const,
    amount: '₹1,00,00,000',
    maturityDate: '2025-03-20',
    interestRate: '6.8%',
    status: 'active' as const,
    description: 'Government of India bonds',
    institution: 'RBI',
    lastUpdated: '2024-01-10',
    nextReview: '2024-03-10',
    return: '₹6,80,000'
  },
  {
    id: '3',
    title: 'Mutual Fund Investment',
    type: 'investment' as const,
    amount: '₹25,00,000',
    maturityDate: '2024-12-31',
    interestRate: '12.5%',
    status: 'active' as const,
    description: 'Equity mutual fund investment',
    institution: 'SBI Mutual Fund',
    lastUpdated: '2024-01-12',
    nextReview: '2024-02-12',
    return: '₹3,12,500'
  },
  {
    id: '4',
    title: 'Corporate Bonds',
    type: 'bond' as const,
    amount: '₹75,00,000',
    maturityDate: '2024-09-30',
    interestRate: '8.2%',
    status: 'active' as const,
    description: 'AAA-rated corporate bonds',
    institution: 'Reliance Industries',
    lastUpdated: '2024-01-08',
    nextReview: '2024-02-08',
    return: '₹6,15,000'
  },
  {
    id: '5',
    title: 'Term Loan',
    type: 'loan' as const,
    amount: '₹2,00,00,000',
    maturityDate: '2026-12-31',
    interestRate: '9.5%',
    status: 'active' as const,
    description: 'Business expansion loan',
    institution: 'ICICI Bank',
    lastUpdated: '2024-01-05',
    nextReview: '2024-02-05',
    return: '-₹19,00,000'
  }
]

export default function EditTreasuryItem() {
  const router = useRouter()
  const params = useParams()
  const id = params?.id as string

  const [formData, setFormData] = useState<TreasuryItemForm>({
    title: '',
    type: 'investment',
    amount: '',
    maturityDate: '',
    interestRate: '',
    status: 'active',
    description: '',
    institution: '',
    nextReview: ''
  })

  useEffect(() => {
    // In a real app, fetch by ID from API
    const item = mockTreasuryItems.find(i => i.id === id)
    if (item) {
      setFormData({
        title: item.title,
        type: item.type,
        amount: item.amount,
        maturityDate: item.maturityDate,
        interestRate: item.interestRate,
        status: item.status,
        description: item.description,
        institution: item.institution,
        nextReview: item.nextReview
      })
    }
  }, [id])

  const handleBack = () => {
    router.back()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // In a real app, this would update via API
    alert('Treasury item updated successfully!')
    router.push('/financial/treasury')
  }

  const item = mockTreasuryItems.find(i => i.id === id)

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Treasury Item Not Found</h1>
          <Button onClick={() => router.push('/financial/treasury')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Treasury
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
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
                <PiggyBank className="h-8 w-8 text-emerald-600" />
                Edit Treasury Item
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Update the details of this treasury item
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle>Treasury Item Details</CardTitle>
            <CardDescription>
              Update the details for this treasury item
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Fixed Deposit - HDFC Bank"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Type</Label>
                  <Select 
                    value={formData.type} 
                    onValueChange={(value: TreasuryItemForm['type']) => setFormData({ ...formData, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="investment">Investment</SelectItem>
                      <SelectItem value="deposit">Deposit</SelectItem>
                      <SelectItem value="loan">Loan</SelectItem>
                      <SelectItem value="bond">Bond</SelectItem>
                      <SelectItem value="equity">Equity</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select 
                    value={formData.status} 
                    onValueChange={(value: TreasuryItemForm['status']) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="matured">Matured</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="amount">Amount</Label>
                  <Input
                    id="amount"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="e.g., ₹50,00,000"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="interestRate">Interest Rate</Label>
                  <Input
                    id="interestRate"
                    value={formData.interestRate}
                    onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
                    placeholder="e.g., 7.5%"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="maturityDate">Maturity Date</Label>
                  <Input
                    id="maturityDate"
                    type="date"
                    value={formData.maturityDate}
                    onChange={(e) => setFormData({ ...formData, maturityDate: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="nextReview">Next Review Date</Label>
                  <Input
                    id="nextReview"
                    type="date"
                    value={formData.nextReview}
                    onChange={(e) => setFormData({ ...formData, nextReview: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="institution">Institution</Label>
                <Input
                  id="institution"
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  placeholder="e.g., HDFC Bank"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter description"
                  rows={4}
                  required
                />
              </div>

              <div className="flex gap-4 justify-end">
                <Button type="button" variant="outline" onClick={handleBack}>
                  Cancel
                </Button>
                <Button type="submit">
                  <Save className="h-4 w-4 mr-2" />
                  Update Treasury Item
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

