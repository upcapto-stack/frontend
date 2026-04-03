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
    /** Optional: show with `showAssigneeReviewer` on review-queue / oversight */
    assigneeLabel?: string;
    reviewerLabel?: string;
}
export interface TaskTableProps {
    data: TaskRow[];
    isLoading?: boolean;
    onRowClick?: (id: string) => void;
    /** Extra columns: who owns the work vs who must review (JTS review queue) */
    showAssigneeReviewer?: boolean;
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
