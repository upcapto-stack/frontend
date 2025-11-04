'use client'

import { useState, use } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Save } from 'lucide-react'

export default function LeaveTypeEditPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const resolvedParams = use(params)
  const typeId = resolvedParams.id

  const [formData, setFormData] = useState({
    name: 'Earned Leave',
    code: 'EL',
    allocationType: 'monthly',
    annualDays: 20,
    accrualRate: 1.5,
    carryForward: 30,
    maxContinuous: 15,
    minNotice: 3
  })

  return (
    <Layout title="Edit Leave Type" subtitle="Configure leave type settings">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">BASIC INFORMATION</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Leave Type Name *</Label>
              <Input value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            </div>
            <div>
              <Label>Leave Type Code *</Label>
              <Input value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value})} />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea rows={3} placeholder="Accrues monthly based on tenure" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">ALLOCATION SETTINGS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Allocation Type *</Label>
              <Select value={formData.allocationType} onValueChange={(v) => setFormData({...formData, allocationType: v})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fixed">Fixed Annual Allocation</SelectItem>
                  <SelectItem value="monthly">Monthly Accrual</SelectItem>
                  <SelectItem value="custom">Custom Calculation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {formData.allocationType === 'monthly' && (
              <div>
                <Label>Accrual Rate (days per month)</Label>
                <Input type="number" value={formData.accrualRate} onChange={(e) => setFormData({...formData, accrualRate: parseFloat(e.target.value)})} />
              </div>
            )}
            {formData.allocationType === 'fixed' && (
              <div>
                <Label>Annual Days</Label>
                <Input type="number" value={formData.annualDays} onChange={(e) => setFormData({...formData, annualDays: parseInt(e.target.value)})} />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">USAGE RESTRICTIONS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Minimum Notice Period (days)</Label>
              <Input type="number" value={formData.minNotice} onChange={(e) => setFormData({...formData, minNotice: parseInt(e.target.value)})} />
            </div>
            <div>
              <Label>Maximum Continuous Days</Label>
              <Input type="number" value={formData.maxContinuous} onChange={(e) => setFormData({...formData, maxContinuous: parseInt(e.target.value)})} />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            <Save className="h-4 w-4 mr-2" />
            Save & Publish
          </Button>
        </div>
      </div>
    </Layout>
  )
}

