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
import { SLAChip, type SLAStatus } from './sla-indicator'

export interface TaskRow {
  id: string
  title: string
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  status: TaskStatus
  dueAt: string
  slaStatus: SLAStatus
}

export interface TaskTableProps {
  data: TaskRow[]
  isLoading?: boolean
  onRowClick?: (id: string) => void
}

/**
 * Priority Badge component
 */
const PriorityBadge: React.FC<{ priority: TaskRow['priority'] }> = ({
  priority,
}) => {
  const colors = {
    CRITICAL: 'bg-red-100 text-red-800',
    HIGH: 'bg-orange-100 text-orange-800',
    MEDIUM: 'bg-yellow-100 text-yellow-800',
    LOW: 'bg-gray-100 text-gray-800',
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
  const date = new Date(dateString)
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
    <div className="overflow-hidden rounded-xl border bg-white">
      <table className="w-full table-fixed border-collapse text-sm">
        <thead className="bg-gray-50">
          <tr>
            {[1, 2, 3, 4].map((i) => (
              <th
                key={i}
                className="px-4 py-2 text-left text-xs font-semibold text-gray-600"
              >
                <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i} className="border-t">
              {[1, 2, 3, 4].map((j) => (
                <td key={j} className="px-4 py-3">
                  <div className="h-4 w-full bg-gray-100 rounded animate-pulse" />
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
    cell: ({ row }) => (
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <PriorityBadge priority={row.original.priority} />
          <span className="font-medium">{row.original.title}</span>
        </div>
        <div className="text-xs text-gray-500">ID: {row.original.id}</div>
      </div>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  {
    accessorKey: 'dueAt',
    header: 'Due',
    cell: ({ getValue }) => (
      <span className="text-sm">{formatRelativeTime(getValue() as string)}</span>
    ),
  },
  {
    accessorKey: 'slaStatus',
    header: 'SLA',
    cell: ({ row }) => <SLAChip status={row.original.slaStatus} />,
  },
]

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
}) => {
  const table = useReactTable({
    data,
    columns: defaultColumns,
    getCoreRowModel: getCoreRowModel(),
  })

  if (isLoading) {
    return <TableSkeleton rows={5} />
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-white">
      <table className="w-full table-fixed border-collapse text-sm">
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-4 py-2 text-left text-xs font-semibold text-gray-600"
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
                colSpan={defaultColumns.length}
                className="px-4 py-6 text-center text-gray-500"
              >
                No tasks found.
              </td>
            </tr>
          ) : (
            table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className={cn(
                  'border-t hover:bg-gray-50 cursor-pointer transition-colors'
                )}
                onClick={() => onRowClick?.(row.original.id)}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 align-top">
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

