/**
 * Canonical JTS task list query params for browser + proxies.
 * Maps legacy frontend keys to backend-friendly names.
 */
export type TaskListFilterInput = {
    page?: number;
    limit?: number;
    /** Assignee: prefer JTS employee id / backend employee id */
    employeeId?: string;
    /** @deprecated use employeeId — still accepted for older pages */
    assignedToEmployeeId?: string;
    /** Some backends expect `assignedTo` */
    assignedTo?: string;
    assignerId?: string;
    status?: string | string[];
    priority?: string | string[];
    source?: string;
    date?: string;
    workdayId?: string;
    requiresApproval?: boolean;
    search?: string;
    taskType?: string;
    /** Review queue: filter by reviewer */
    reviewerEmployeeId?: string;
};
export declare function appendTaskListFilters(params: URLSearchParams, filters: TaskListFilterInput): void;
