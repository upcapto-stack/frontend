import * as React from 'react';
import { type TaskStatus } from './status-badge';
import { type SLAStatus } from './sla-indicator';
export interface TaskRow {
    id: string;
    title: string;
    priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
    status: TaskStatus;
    dueAt: string;
    slaStatus: SLAStatus;
    /** When API sends display code */
    taskCode?: string;
    isBlocked?: boolean;
    escalationLevel?: number;
}
export interface TaskTableProps {
    data: TaskRow[];
    isLoading?: boolean;
    onRowClick?: (id: string) => void;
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
export declare const TaskTable: React.FC<TaskTableProps>;
