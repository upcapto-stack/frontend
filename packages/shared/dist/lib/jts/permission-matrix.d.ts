import type { JtsPermissionMatrix, JtsRbacRole, JtsTaskAction } from './domain-contract';
/**
 * Default JTS permission matrix (illustrative). Tenant/backend may override.
 * true = allowed; false/undefined = deny.
 */
export declare const JTS_DEFAULT_PERMISSION_MATRIX: JtsPermissionMatrix;
export declare function isActionAllowed(role: JtsRbacRole, action: JtsTaskAction): boolean;
/** Merge tenant overrides (true/false per action). */
export declare function mergePermissionMatrix(base: JtsPermissionMatrix, override: Partial<Record<JtsRbacRole, Partial<Record<JtsTaskAction, boolean>>>>): JtsPermissionMatrix;
