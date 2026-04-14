'use client'

import { useState } from 'react'
import AppLayout from '@/components/AppLayout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Modal } from '@/components/ui/Modal'
import { 
  Settings, 
  Plus, 
  Edit, 
  Trash2,
  Save,
  Clock,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react'
import { useAuthStore } from '@etelios/shared'
import { getNavTierForUser, canSeeNavItem } from '@etelios/shared/lib/hrms-nav-access'

export default function SLAConfigPage() {
  const authUser = useAuthStore((s) => s.user)
  const tier = getNavTierForUser(authUser ?? null)
  const canAccessSlaConfig = canSeeNavItem(tier, 'hr')
  const [slaRules, setSlaRules] = useState([
    {
      id: '1',
      name: 'Task Completion - Critical',
      taskType: 'Task Completion',
      priority: 'CRITICAL',
      duration: 2,
      durationUnit: 'hours',
      alertBefore: 30,
      alertUnit: 'minutes',
      status: 'ACTIVE'
    },
    {
      id: '2',
      name: 'Task Completion - High',
      taskType: 'Task Completion',
      priority: 'HIGH',
      duration: 4,
      durationUnit: 'hours',
      alertBefore: 1,
      alertUnit: 'hour',
      status: 'ACTIVE'
    },
    {
      id: '3',
      name: 'Response Time - Standard',
      taskType: 'Response Time',
      priority: 'MEDIUM',
      duration: 8,
      durationUnit: 'hours',
      alertBefore: 2,
      alertUnit: 'hours',
      status: 'ACTIVE'
    }
  ])

  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)
  const [newRule, setNewRule] = useState({
    name: '',
    taskType: 'Task Completion',
    priority: 'MEDIUM',
    duration: '',
    durationUnit: 'hours',
    alertBefore: '',
    alertUnit: 'minutes'
  })

  const handleSave = (id: string) => {
    setEditingId(null)
    alert('SLA rule saved successfully!')
  }

  const handleSaveNewRule = () => {
    setIsAdding(false)
    alert('New SLA rule added successfully!')
    setNewRule({
      name: '',
      taskType: 'Task Completion',
      priority: 'MEDIUM',
      duration: '',
      durationUnit: 'hours',
      alertBefore: '',
      alertUnit: 'minutes'
    })
  }

  const handleDelete = (id: string) => {
    setShowDeleteConfirm(id)
  }

  const confirmDelete = () => {
    if (showDeleteConfirm) {
      setSlaRules(slaRules.filter(rule => rule.id !== showDeleteConfirm))
      setShowDeleteConfirm(null)
    }
  }

  if (!canAccessSlaConfig) {
    return (
      <AppLayout>
        <div className="max-w-3xl mx-auto py-10">
          <Card>
            <CardHeader>
              <CardTitle>Access Restricted</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              SLA Configuration is available for HR tier and above.
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                SLA Configuration
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Configure Service Level Agreement rules and thresholds
              </p>
            </div>
            <Button onClick={() => setIsAdding(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add SLA Rule
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Active Rules</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {slaRules.filter(r => r.status === 'ACTIVE').length}
                  </p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Rules</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{slaRules.length}</p>
                </div>
                <Settings className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Avg. SLA Duration</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">4.7h</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* SLA Rules List */}
        <div className="space-y-4">
          {slaRules.map((rule) => (
            <Card key={rule.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {rule.name}
                      </h3>
                      <Badge variant="outline">{rule.status}</Badge>
                      <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300">
                        {rule.taskType}
                      </Badge>
                      <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300">
                        {rule.priority}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-sm text-gray-600 dark:text-gray-400">SLA Duration</Label>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          {rule.duration} {rule.durationUnit}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600 dark:text-gray-400">Alert Before</Label>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          {rule.alertBefore} {rule.alertUnit}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600 dark:text-gray-400">Status</Label>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                          {rule.status}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingId(rule.id)}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(rule.id)}
                      className="border-red-300 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add New Rule Form */}
        {isAdding && (
          <Card className="mt-6 border-2 border-blue-200 dark:border-blue-800">
            <CardHeader>
              <CardTitle>Add New SLA Rule</CardTitle>
              <CardDescription>Configure a new Service Level Agreement rule</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Rule Name *</Label>
                  <Input
                    value={newRule.name}
                    onChange={(e) => setNewRule({ ...newRule, name: e.target.value })}
                    placeholder="e.g., Task Completion - Critical"
                  />
                </div>
                <div>
                  <Label>Task Type</Label>
                  <select
                    value={newRule.taskType}
                    onChange={(e) => setNewRule({ ...newRule, taskType: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                  >
                    <option>Task Completion</option>
                    <option>Response Time</option>
                    <option>Resolution Time</option>
                  </select>
                </div>
                <div>
                  <Label>Priority</Label>
                  <select
                    value={newRule.priority}
                    onChange={(e) => setNewRule({ ...newRule, priority: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                  >
                    <option>CRITICAL</option>
                    <option>HIGH</option>
                    <option>MEDIUM</option>
                    <option>LOW</option>
                  </select>
                </div>
                <div>
                  <Label>SLA Duration *</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      value={newRule.duration}
                      onChange={(e) => setNewRule({ ...newRule, duration: e.target.value })}
                      placeholder="2"
                    />
                    <select
                      value={newRule.durationUnit}
                      onChange={(e) => setNewRule({ ...newRule, durationUnit: e.target.value })}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                    >
                      <option>minutes</option>
                      <option>hours</option>
                      <option>days</option>
                    </select>
                  </div>
                </div>
                <div>
                  <Label>Alert Before *</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      value={newRule.alertBefore}
                      onChange={(e) => setNewRule({ ...newRule, alertBefore: e.target.value })}
                      placeholder="30"
                    />
                    <select
                      value={newRule.alertUnit}
                      onChange={(e) => setNewRule({ ...newRule, alertUnit: e.target.value })}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                    >
                      <option>minutes</option>
                      <option>hours</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-6">
                <Button onClick={handleSaveNewRule}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Rule
                </Button>
                <Button variant="outline" onClick={() => {
                  setIsAdding(false)
                  setNewRule({
                    name: '',
                    taskType: 'Task Completion',
                    priority: 'MEDIUM',
                    duration: '',
                    durationUnit: 'hours',
                    alertBefore: '',
                    alertUnit: 'minutes'
                  })
                }}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={!!showDeleteConfirm}
          onClose={() => setShowDeleteConfirm(null)}
          title="Delete SLA Rule"
          size="md"
        >
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Are you sure you want to delete this SLA rule? This action cannot be undone.
            </p>
            {showDeleteConfirm && (
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <p className="font-semibold text-gray-900 dark:text-white">
                  {slaRules.find(r => r.id === showDeleteConfirm)?.name}
                </p>
              </div>
            )}
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowDeleteConfirm(null)}>
                Cancel
              </Button>
              <Button
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Rule
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </AppLayout>
  )
}

