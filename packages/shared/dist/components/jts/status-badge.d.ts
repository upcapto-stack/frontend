import * as React from 'react';
export type TaskStatus = 'DRAFT' | 'PENDING_APPROVAL' | 'ASSIGNED' | 'ACCEPTED' | 'IN_PROGRESS' | 'ON_HOLD' | 'BLOCKED' | 'PENDING_REVIEW' | 'COMPLETED' | 'REOPENED' | 'REJECTED' | 'CANCELLED' | 'ARCHIVED';
export interface StatusBadgeProps {
    status: TaskStatus;
    size?: 'sm' | 'md';
}
export declare const StatusBadge: React.FC<StatusBadgeProps>;
