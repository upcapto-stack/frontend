import type { JtsRbacRole, JtsTaskStatus } from './domain-contract';
/** One allowed transition row (product + API should match). */
export interface JtsTransitionRule {
    from: JtsTaskStatus;
    to: JtsTaskStatus;
    /** Who may trigger; empty = system/automatic only */
    actorRoles: JtsRbacRole[];
    /** Requires approval step before landing in `to` */
    requiresApproval: boolean;
    /** System-generated (scheduler, SLA engine, recurrence) */
    automatic: boolean;
    notes?: string;
}
/**
 * Default transition matrix — extend per tenant in DB/config later.
 * Rows are illustrative; backend remains source of truth for enforcement.
 */
export declare const JTS_DEFAULT_TRANSITION_MATRIX: JtsTransitionRule[];
export interface CanTransitionContext {
    actorRole: JtsRbacRole;
    /** If true, skip role check (system job) */
    system?: boolean;
}
export declare function findTransitionRules(from: JtsTaskStatus, to: JtsTaskStatus): JtsTransitionRule[];
/** Returns whether any rule allows this transition for the actor (or system). */
export declare function canTransition(from: JtsTaskStatus, to: JtsTaskStatus, ctx: CanTransitionContext): boolean;
/** Roles that may trigger transition `from → to` (union of matching rules). */
export declare function allowedRolesForTransition(from: JtsTaskStatus, to: JtsTaskStatus): JtsRbacRole[];
/** Distinct target statuses allowed from `from` for this actor (or system). */
export declare function getAllowedNextStatuses(from: JtsTaskStatus, ctx: CanTransitionContext): JtsTaskStatus[];
