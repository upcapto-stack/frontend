'use client'

import * as React from 'react'
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { cn } from '../../utils/cn'
import { StatusBadge, type TaskStatus } from './status-badge'
import { Badge } from '../ui/badge'
import { SLAChip, type SLAStatus } from './sla-indicator'

export interface TaskRow {
  id: string
  title: string
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  status: TaskStatus
  dueAt: string
  slaStatus: SLAStatus
  /** When API sends display code */
  taskCode?: string
  isBlocked?: boolean
  escalationLevel?: number
  /** Optional: show with `showAssigneeReviewer` on review-queue / oversight */
  assigneeLabel?: string
  reviewerLabel?: string
}

export interface TaskTableProps {
  data: TaskRow[]
  isLoading?: boolean
  onRowClick?: (id: string) => void
  /** Extra columns: who owns the work vs who must review (JTS review queue) */
  showAssigneeReviewer?: boolean
}

/**
 * Priority Badge component
 */
const PriorityBadge: React.FC<{ priority: TaskRow['priority'] }> = ({
  priority,
}) => {
  const colors = {
    CRITICAL: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200',
    HIGH: 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200',
    MEDIUM: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200',
    LOW: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        colors[priority]
      )}
    >
      {priority}
    </span>
  )
}

/**
 * Format relative time (e.g., "2h ago", "in 3d")
 */
function formatRelativeTime(dateString: string): string {
  if (dateString == null || String(dateString).trim() === '') {
    return '—'
  }
  const date = new Date(dateString)
  if (Number.isNaN(date.getTime())) {
    return '—'
  }
  const now = new Date()
  const diffMs = date.getTime() - now.getTime()
  const diffMins = Math.floor(diffMs / (1000 * 60))
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (Math.abs(diffMins) < 60) {
    return diffMins >= 0 ? `in ${diffMins}m` : `${Math.abs(diffMins)}m ago`
  }
  if (Math.abs(diffHours) < 24) {
    return diffHours >= 0 ? `in ${diffHours}h` : `${Math.abs(diffHours)}h ago`
  }
  return diffDays >= 0 ? `in ${diffDays}d` : `${Math.abs(diffDays)}d ago`
}

/**
 * Table Skeleton component for loading state
 */
const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      <table className="w-full table-fixed border-collapse text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800/60">
          <tr>
            {[1, 2, 3, 4].map((i) => (
              <th
                key={i}
                className="px-4 py-2 text-left text-xs font-semibold text-gray-600 dark:text-gray-300"
              >
                <div className="h-4 w-24 rounded bg-gray-200 dark:bg-gray-700 animate-pulse" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i} className="border-t border-gray-200 dark:border-gray-800">
              {[1, 2, 3, 4].map((j) => (
                <td key={j} className="px-4 py-3">
                  <div className="h-4 w-full rounded bg-gray-100 dark:bg-gray-800 animate-pulse" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/**
 * Default columns for TaskTable
 */
const defaultColumns: ColumnDef<TaskRow>[] = [
  {
    accessorKey: 'title',
    header: 'Task',
    cell: ({ row }) => {
      return (
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <PriorityBadge priority={row.original.priority} />
            <span className="font-medium text-gray-900 dark:text-gray-100">{row.original.title}</span>
            {row.original.isBlocked && (
              <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                Blocked
              </Badge>
            )}
            {typeof row.original.escalationLevel === 'number' && row.original.escalationLevel > 0 && (
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                Esc. {row.original.escalationLevel}
              </Badge>
            )}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-300">
            {row.original.taskCode ?? `ID: ${row.original.id.slice(0, 8)}…`}
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  {
    accessorKey: 'dueAt',
    header: 'Due',
    cell: ({ getValue, row }) => {
      const due = getValue() as string
      const dueMs = due && String(due).trim() ? new Date(due).getTime() : Number.NaN
      const hasDue = !Number.isNaN(dueMs)
      const overdue =
        hasDue &&
        !['COMPLETED', 'DONE', 'CANCELLED', 'ARCHIVED', 'REJECTED'].includes(row.original.status as string) &&
        dueMs < Date.now()
      return (
        <span className={cn('text-sm text-gray-700 dark:text-gray-200', overdue && 'font-medium text-red-600 dark:text-red-300')}>
          {formatRelativeTime(due ?? '')}
        </span>
      )
    },
  },
  {
    accessorKey: 'slaStatus',
    header: 'SLA',
    cell: ({ row }) => <SLAChip status={row.original.slaStatus} />,
  },
]

const assigneeReviewerColumns: ColumnDef<TaskRow>[] = [
  {
    id: 'assignee',
    header: 'Assignee',
    cell: ({ row }) => (
      <span className="block max-w-[160px] truncate text-sm text-gray-700 dark:text-gray-200" title={row.original.assigneeLabel}>
        {row.original.assigneeLabel?.trim() ? row.original.assigneeLabel : '—'}
      </span>
    ),
  },
  {
    id: 'reviewer',
    header: 'Reviewer',
    cell: ({ row }) => (
      <span className="block max-w-[160px] truncate text-sm text-gray-700 dark:text-gray-200" title={row.original.reviewerLabel}>
        {row.original.reviewerLabel?.trim() ? row.original.reviewerLabel : '—'}
      </span>
    ),
  },
]

function buildTaskTableColumns(showAssigneeReviewer: boolean): ColumnDef<TaskRow>[] {
  if (!showAssigneeReviewer) return defaultColumns
  const [taskCol, ...rest] = defaultColumns
  return [taskCol, ...assigneeReviewerColumns, ...rest]
}

/**
 * TaskTable component using TanStack Table
 * 
 * @example
 * ```tsx
 * <TaskTable
 *   data={tasks}
 *   isLoading={loading}
 *   onRowClick={(id) => router.push(`/tasks/${id}`)}
 * />
 * ```
 */
export const TaskTable: React.FC<TaskTableProps> = ({
  data,
  isLoading,
  onRowClick,
  showAssigneeReviewer = false,
}) => {
  const columns = React.useMemo(() => buildTaskTableColumns(showAssigneeReviewer), [showAssigneeReviewer])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  if (isLoading) {
    return <TableSkeleton rows={5} />
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      <table className="w-full table-fixed border-collapse text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800/60">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-2 text-left text-xs font-semibold text-gray-600 dark:text-gray-300"
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-6 text-center text-gray-500 dark:text-gray-400"
              >
                No tasks found.
              </td>
            </tr>
          ) : (
            table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className={cn(
                  'cursor-pointer border-t border-gray-200 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/40'
                )}
                onClick={() => onRowClick?.(row.original.id)}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 align-top text-gray-900 dark:text-gray-100">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

