'use client'

import { useState } from 'react'
import { Plus, Eye, Bell, Filter } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

interface Assignment {
  id: string
  lesson: string
  audience: string
  start: string
  due: string
  mandatory: boolean
  assignedTo: number
  status: string
}

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: '1',
      lesson: 'BlueCut Pitch 101',
      audience: 'Sales, Raipur',
      start: '21 Oct',
      due: '25 Oct',
      mandatory: true,
      assignedTo: 45,
      status: 'In progress'
    }
  ])
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false)
  const [filters, setFilters] = useState({
    store: '',
    role: '',
    lesson: '',
    status: ''
  })

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'in progress':
        return <Badge className="bg-[#FFC107] text-white">In progress</Badge>
      case 'completed':
        return <Badge className="bg-[#4CAF50] text-white">Completed</Badge>
      case 'assigned':
        return <Badge className="bg-[#0062FF] text-white">Assigned</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="p-3 sm:p-4 lg:p-6 space-y-4 sm:space-y-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Assignments
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage training assignments and track progress
          </p>
        </div>
        <Dialog open={isAssignModalOpen} onOpenChange={setIsAssignModalOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#0062FF] hover:bg-[#0052E6] text-white">
              <Plus className="mr-2 h-4 w-4" />
              Assign New
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Assign Training</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label htmlFor="lesson">Select Lesson</Label>
                <select
                  id="lesson"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
                >
                  <option value="">Choose a lesson...</option>
                  <option value="1">BlueCut Pitch 101</option>
                  <option value="2">Sales Fundamentals</option>
                </select>
              </div>

              <div>
                <Label>Select Audience</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="users" />
                    <Label htmlFor="users">Users</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="stores" />
                    <Label htmlFor="stores">Stores</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="roles" />
                    <Label htmlFor="roles">Roles</Label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input id="startDate" type="date" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="dueDate">Due Date</Label>
                  <Input id="dueDate" type="date" className="mt-1" />
                </div>
              </div>

              <div>
                <Label>Notify Channels</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="inapp" defaultChecked />
                    <Label htmlFor="inapp">In-App</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="whatsapp" defaultChecked />
                    <Label htmlFor="whatsapp">WhatsApp</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="email" />
                    <Label htmlFor="email">Email</Label>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <textarea
                  id="message"
                  className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
                  rows={3}
                  defaultValue="You have been assigned a new training. Please complete it by the due date."
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setIsAssignModalOpen(false)}>
                  Cancel
                </Button>
                <Button className="bg-[#0062FF] hover:bg-[#0052E6] text-white" onClick={() => setIsAssignModalOpen(false)}>
                  Assign Now
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-lg">
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="storeFilter">Store</Label>
              <select
                id="storeFilter"
                value={filters.store}
                onChange={(e) => setFilters({ ...filters, store: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
              >
                <option value="">All Stores</option>
                <option value="raipur">Raipur</option>
                <option value="indore">Indore</option>
              </select>
            </div>
            <div>
              <Label htmlFor="roleFilter">Role</Label>
              <select
                id="roleFilter"
                value={filters.role}
                onChange={(e) => setFilters({ ...filters, role: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
              >
                <option value="">All Roles</option>
                <option value="sales">Sales</option>
                <option value="manager">Manager</option>
              </select>
            </div>
            <div>
              <Label htmlFor="lessonFilter">Lesson</Label>
              <select
                id="lessonFilter"
                value={filters.lesson}
                onChange={(e) => setFilters({ ...filters, lesson: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
              >
                <option value="">All Lessons</option>
                <option value="bluecut">BlueCut Pitch 101</option>
              </select>
            </div>
            <div>
              <Label htmlFor="statusFilter">Status</Label>
              <select
                id="statusFilter"
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="w-full mt-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800"
              >
                <option value="">All Status</option>
                <option value="assigned">Assigned</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Assignments Table */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Training Assignments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto -mx-3 sm:mx-0">
            <div className="inline-block min-w-full align-middle px-3 sm:px-0">
              <div className="overflow-hidden">
                <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Lesson
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Audience
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Start
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Due
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Mandatory
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Assigned To
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {assignments.map((assignment) => (
                  <tr
                    key={assignment.id}
                    className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <td className="py-4 px-4 text-sm text-gray-900 dark:text-white">
                      {assignment.lesson}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {assignment.audience}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {assignment.start}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {assignment.due}
                    </td>
                    <td className="py-4 px-4 text-sm">
                      {assignment.mandatory ? (
                        <span className="text-[#4CAF50]">✅</span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {assignment.assignedTo} users
                    </td>
                    <td className="py-4 px-4 text-sm">
                      {getStatusBadge(assignment.status)}
                    </td>
                    <td className="py-4 px-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          aria-label="View assignment"
                          title="View assignment"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          aria-label="Send notification"
                          title="Send notification"
                        >
                          <Bell className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
                </table>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
