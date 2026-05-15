'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from '@/components/layout/Layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Save, Trash2, Settings, ArrowLeft } from 'lucide-react'
import { apiClient } from '@etelios/shared'
import { fetchHrLeaveWorkflow } from '@/core/api'


interface WorkflowStep {
  id: number | string
  name: string
  required: boolean
  autoApprove: boolean
  timeLimit: number
  timeoutAction: string
  condition?: string
}

const DEFAULT_STEPS: WorkflowStep[] = [
  { id: 1, name: 'Reporting Manager', required: true, autoApprove: true, timeLimit: 48, timeoutAction: 'Escalate' },
  { id: 2, name: 'HR Manager', required: true, autoApprove: false, timeLimit: 24, timeoutAction: 'Escalate' },
  { id: 3, name: 'Final Approval', required: true, autoApprove: false, timeLimit: 72, timeoutAction: 'Escalate', condition: 'Days > 7' }
]

export default function WorkflowConfigurationPage() {
  const router = useRouter()
  const [workflowSteps, setWorkflowSteps] = useState<WorkflowStep[]>(DEFAULT_STEPS)
  const [parallelApprovals, setParallelApprovals] = useState(false)
  const [requireAllApprovals, setRequireAllApprovals] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetchHrLeaveWorkflow().then((payload) => {
      const res = { data: payload } as any
      if (cancelled) return
      const envelope = (res as { data?: { data?: unknown; steps?: WorkflowStep[]; parallelApprovals?: boolean; requireAllApprovals?: boolean } }).data
      const workflowData = (envelope && typeof envelope === 'object' && (envelope as any).data != null) ? (envelope as any).data : envelope
      const cfg = workflowData as { steps?: WorkflowStep[]; parallelApprovals?: boolean; requireAllApprovals?: boolean } | undefined
      if (cfg?.steps && Array.isArray(cfg.steps) && cfg.steps.length > 0) {
        setWorkflowSteps(cfg.steps.map((s: any) => ({
          id: s.id ?? s.step_id,
          name: s.name ?? '',
          required: s.required !== false,
          autoApprove: s.autoApprove ?? s.auto_approve ?? false,
          timeLimit: s.timeLimit ?? s.time_limit ?? 24,
          timeoutAction: s.timeoutAction ?? s.timeout_action ?? 'Escalate',
          condition: s.condition
        })))
      }
      if (cfg?.parallelApprovals != null) setParallelApprovals(!!cfg.parallelApprovals)
      if (cfg?.requireAllApprovals != null) setRequireAllApprovals(!!cfg.requireAllApprovals)
    }).catch(() => {}).finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try {
      await apiClient.put('/api/hr/leave/workflow', {
        steps: workflowSteps,
        parallelApprovals,
        requireAllApprovals
      })
      // could show toast
    } catch {
      // could show error
    } finally {
      setSaving(false)
    }
  }

  return (
    <Layout title="Approval Workflow Configuration" subtitle="Configure leave approval workflow">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.push('/hr/leave/dashboard')} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">DEFAULT WORKFLOW</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {workflowSteps.map((step, index) => (
              <div key={step.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                    Step {step.id}: {step.name}
                  </h3>
                  {workflowSteps.length > 1 && (
                    <Button variant="ghost" size="sm" className="text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id={`required-${step.id}`} defaultChecked={step.required} className="h-4 w-4 text-blue-600 rounded" />
                    <Label htmlFor={`required-${step.id}`} className="text-gray-700 dark:text-gray-300">Required</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id={`auto-${step.id}`} defaultChecked={step.autoApprove} className="h-4 w-4 text-blue-600 rounded" />
                    <Label htmlFor={`auto-${step.id}`} className="text-gray-700 dark:text-gray-300">Auto-approve if absent</Label>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Time limit (hours)</Label>
                    <Input type="number" defaultValue={step.timeLimit} className="bg-white dark:bg-gray-700" />
                  </div>
                  <div>
                    <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Action if timeout</Label>
                    <Select defaultValue={step.timeoutAction}>
                      <SelectTrigger className="bg-white dark:bg-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Escalate">Escalate</SelectItem>
                        <SelectItem value="Auto-approve">Auto-approve</SelectItem>
                        <SelectItem value="Auto-reject">Auto-reject</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {step.condition && (
                    <div className="md:col-span-2">
                      <Label className="text-sm text-gray-600 dark:text-gray-400 mb-2 block">Trigger Condition</Label>
                      <Input defaultValue={step.condition} className="bg-white dark:bg-gray-700" placeholder="Days > 7" />
                    </div>
                  )}
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Workflow Step
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">WORKFLOW SETTINGS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="parallel" checked={parallelApprovals} onChange={(e) => setParallelApprovals(e.target.checked)} className="h-4 w-4 text-blue-600 rounded" />
              <Label htmlFor="parallel" className="text-gray-700 dark:text-gray-300">Enable parallel approvals (multiple approvers)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="require-all" checked={requireAllApprovals} onChange={(e) => setRequireAllApprovals(e.target.checked)} className="h-4 w-4 text-blue-600 rounded" />
              <Label htmlFor="require-all" className="text-gray-700 dark:text-gray-300">Require all approvals for parallel workflow</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="reminders" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
              <Label htmlFor="reminders" className="text-gray-700 dark:text-gray-300">Send reminder notifications</Label>
              <Input type="number" defaultValue={12} className="w-20 ml-4" />
              <span className="text-sm text-gray-600 dark:text-gray-400">hours</span>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="escalation" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
              <Label htmlFor="escalation" className="text-gray-700 dark:text-gray-300">Enable escalation</Label>
              <div className="w-40 ml-4">
                <Select defaultValue="HR Head">
                  <SelectTrigger className="bg-white dark:bg-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HR Head">HR Head</SelectItem>
                    <SelectItem value="CEO">CEO</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">After</span>
              <Input type="number" defaultValue={72} className="w-20 ml-2" />
              <span className="text-sm text-gray-600 dark:text-gray-400">hours</span>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="delegation" className="h-4 w-4 text-blue-600 rounded" />
              <Label htmlFor="delegation" className="text-gray-700 dark:text-gray-300">Allow delegation</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="require-reason" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
              <Label htmlFor="require-reason" className="text-gray-700 dark:text-gray-300">Require reason for rejection</Label>
            </div>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="allow-comments" defaultChecked className="h-4 w-4 text-blue-600 rounded" />
              <Label htmlFor="allow-comments" className="text-gray-700 dark:text-gray-300">Allow comments at each step</Label>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleSave} disabled={saving}>
            <Save className="h-4 w-4 mr-2" />
            {saving ? 'Saving...' : 'Save Workflow Configuration'}
          </Button>
        </div>
      </div>
    </Layout>
  )
}

