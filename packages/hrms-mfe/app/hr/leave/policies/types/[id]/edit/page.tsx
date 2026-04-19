'use client'

import { useState, use } from 'react'
import { useRouter } from 'next/navigation'
import { apiClient } from '@etelios/shared'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Loader2, Save } from 'lucide-react'

type LeaveTypeForm = {
  name: string
  code: string
  description: string
  allocationType: string
  annualDays: number
  accrualRate: number
  carryForward: number
  maxContinuous: number
  minNotice: number
}

const defaultNew: LeaveTypeForm = {
  name: '',
  code: '',
  description: '',
  allocationType: 'monthly',
  annualDays: 0,
  accrualRate: 0,
  carryForward: 0,
  maxContinuous: 0,
  minNotice: 0,
}

const defaultEdit: LeaveTypeForm = {
  name: 'Earned Leave',
  code: 'EL',
  description: '',
  allocationType: 'monthly',
  annualDays: 20,
  accrualRate: 1.5,
  carryForward: 30,
  maxContinuous: 15,
  minNotice: 3,
}

function finiteOrZero(n: number): number {
  return Number.isFinite(n) ? n : 0
}

function parseNum(raw: string, mode: 'int' | 'float'): number {
  if (raw === '' || raw === '-' || raw === '.' || raw === '-.') return 0
  const n = mode === 'int' ? parseInt(raw, 10) : parseFloat(raw)
  return Number.isFinite(n) ? n : 0
}

/** Avoid passing NaN into `<input type="number" value={...} />`. */
function numInputValue(n: number): number | string {
  return Number.isFinite(n) ? n : ''
}

function buildPayload(formData: LeaveTypeForm) {
  return {
    name: formData.name.trim(),
    code: formData.code.trim().toUpperCase(),
    description: formData.description.trim(),
    allocationType: formData.allocationType,
    annualDays: finiteOrZero(formData.annualDays),
    accrualRate: finiteOrZero(formData.accrualRate),
    carryForward: finiteOrZero(formData.carryForward),
    maxContinuous: finiteOrZero(formData.maxContinuous),
    minNotice: finiteOrZero(formData.minNotice),
    allocation_type: formData.allocationType,
    annual_days: finiteOrZero(formData.annualDays),
    accrual_rate: finiteOrZero(formData.accrualRate),
    carry_forward: finiteOrZero(formData.carryForward),
    max_continuous: finiteOrZero(formData.maxContinuous),
    min_notice_days: finiteOrZero(formData.minNotice),
  }
}

export default function LeaveTypeEditPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const resolvedParams = use(params)
  const typeId = resolvedParams.id
  const isNew = typeId === 'new'

  const [formData, setFormData] = useState<LeaveTypeForm>(() => (isNew ? defaultNew : defaultEdit))
  const [submitting, setSubmitting] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const handleSave = async () => {
    setSaveError(null)
    const name = formData.name.trim()
    const code = formData.code.trim()
    if (!name || !code) {
      setSaveError('Leave type name and code are required.')
      return
    }
    const payload = buildPayload({ ...formData, name, code })
    setSubmitting(true)
    try {
      if (isNew) {
        await apiClient.post('/api/hr/policies/leave/types', payload)
      } else {
        await apiClient.put(`/api/hr/policies/leave/types/${encodeURIComponent(typeId)}`, payload)
      }
      router.push('/hr/leave/policies')
    } catch (err: unknown) {
      const ax = err as { response?: { data?: { message?: string; error?: string } }; message?: string }
      const msg =
        ax?.response?.data?.message ||
        ax?.response?.data?.error ||
        ax?.message ||
        'Save failed. Check network and backend route for leave types.'
      setSaveError(String(msg))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Layout
      title={isNew ? 'New Leave Type' : 'Edit Leave Type'}
      subtitle={isNew ? 'Add a new leave type' : 'Configure leave type settings'}
    >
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
              <Textarea
                rows={3}
                placeholder="Accrues monthly based on tenure"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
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
                <Input
                  type="number"
                  step="0.1"
                  value={numInputValue(formData.accrualRate)}
                  onChange={(e) =>
                    setFormData({ ...formData, accrualRate: parseNum(e.target.value, 'float') })
                  }
                />
              </div>
            )}
            {formData.allocationType === 'fixed' && (
              <div>
                <Label>Annual Days</Label>
                <Input
                  type="number"
                  value={numInputValue(formData.annualDays)}
                  onChange={(e) =>
                    setFormData({ ...formData, annualDays: parseNum(e.target.value, 'int') })
                  }
                />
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
              <Input
                type="number"
                value={numInputValue(formData.minNotice)}
                onChange={(e) =>
                  setFormData({ ...formData, minNotice: parseNum(e.target.value, 'int') })
                }
              />
            </div>
            <div>
              <Label>Maximum Continuous Days</Label>
              <Input
                type="number"
                value={numInputValue(formData.maxContinuous)}
                onChange={(e) =>
                  setFormData({ ...formData, maxContinuous: parseNum(e.target.value, 'int') })
                }
              />
            </div>
          </CardContent>
        </Card>

        {saveError && (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {saveError}
          </p>
        )}
        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => router.back()} disabled={submitting}>
            Cancel
          </Button>
          <Button
            className="bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => void handleSave()}
            disabled={submitting}
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Save & Publish
          </Button>
        </div>
      </div>
    </Layout>
  )
}

