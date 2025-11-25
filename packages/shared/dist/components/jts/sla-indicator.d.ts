import * as React from 'react';
export type SLAStatus = 'OK' | 'PRE_SLA' | 'BREACH' | 'EXTRA_DELAY';
export interface SLAIndicatorProps {
    dueAt: Date;
    slaMinutes: number;
    now?: Date;
}
export interface SLAChipProps {
    status: SLAStatus;
    size?: 'sm' | 'md';
}
/**
 * SLA Indicator component with progress bar
 */
export declare const SLAIndicator: React.FC<SLAIndicatorProps>;
/**
 * SLA Chip component for displaying SLA status as a badge
 */
export declare const SLAChip: React.FC<SLAChipProps>;
