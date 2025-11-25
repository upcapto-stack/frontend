import * as React from 'react';
export type EscalationLevel = 'PRE_SLA' | 'SLA_BREACH' | 'EXTRA_DELAY';
export interface EscalationBadgeProps {
    level: EscalationLevel;
    size?: 'sm' | 'md';
}
export declare const EscalationBadge: React.FC<EscalationBadgeProps>;
