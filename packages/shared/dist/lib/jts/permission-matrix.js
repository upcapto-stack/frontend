/**
 * Default JTS permission matrix (illustrative). Tenant/backend may override.
 * true = allowed; false/undefined = deny.
 */
export const JTS_DEFAULT_PERMISSION_MATRIX = {
    EMPLOYEE: {
        CREATE: true,
        EDIT: true,
        ACCEPT: true,
        REJECT_ASSIGNMENT: true,
        START: true,
        PAUSE: true,
        RESUME: true,
        COMPLETE: true,
        SUBMIT_REVIEW: true,
        REQUEST_EXTENSION: true,
        COMMENT: true,
        UPLOAD_EVIDENCE: true,
    },
    MANAGER: {
        CREATE: true,
        EDIT: true,
        ASSIGN: true,
        REASSIGN: true,
        COMPLETE: true,
        SUBMIT_REVIEW: true,
        APPROVE_REVIEW: true,
        REJECT_REVIEW: true,
        REQUEST_EXTENSION: true,
        DECIDE_EXTENSION: true,
        CANCEL: true,
        REOPEN: true,
        ARCHIVE: true,
        ESCALATE_MANUAL: true,
        COMMENT: true,
        UPLOAD_EVIDENCE: true,
        BULK_ASSIGN: true,
    },
    HR: {
        CREATE: true,
        EDIT: true,
        ASSIGN: true,
        REASSIGN: true,
        CANCEL: true,
        COMMENT: true,
        BULK_ASSIGN: true,
    },
    REVIEWER: {
        SUBMIT_REVIEW: false,
        APPROVE_REVIEW: true,
        REJECT_REVIEW: true,
        COMMENT: true,
        UPLOAD_EVIDENCE: true,
    },
    DEPT_HEAD: {
        CREATE: true,
        ASSIGN: true,
        REASSIGN: true,
        APPROVE_REVIEW: true,
        REJECT_REVIEW: true,
        DECIDE_EXTENSION: true,
        ESCALATE_MANUAL: true,
        COMMENT: true,
        BULK_ASSIGN: true,
    },
    ADMIN: {
        CREATE: true,
        EDIT: true,
        DELETE: true,
        ASSIGN: true,
        REASSIGN: true,
        CANCEL: true,
        REOPEN: true,
        ARCHIVE: true,
        FORCE_CLOSE: true,
        SLA_OVERRIDE: true,
        ESCALATE_MANUAL: true,
        COMMENT: true,
        UPLOAD_EVIDENCE: true,
        BULK_ASSIGN: true,
    },
    SUPERADMIN: {
        CREATE: true,
        EDIT: true,
        DELETE: true,
        ASSIGN: true,
        REASSIGN: true,
        CANCEL: true,
        REOPEN: true,
        ARCHIVE: true,
        FORCE_CLOSE: true,
        SLA_OVERRIDE: true,
        ESCALATE_MANUAL: true,
        COMMENT: true,
        UPLOAD_EVIDENCE: true,
        BULK_ASSIGN: true,
    },
    FOUNDER_OFFICE: {
        REOPEN: true,
        FORCE_CLOSE: true,
        ESCALATE_MANUAL: true,
        SLA_OVERRIDE: true,
        COMMENT: true,
    },
};
export function isActionAllowed(role, action) {
    const row = JTS_DEFAULT_PERMISSION_MATRIX[role];
    return row?.[action] === true;
}
/** Merge tenant overrides (true/false per action). */
export function mergePermissionMatrix(base, override) {
    const out = { ...base };
    for (const r of Object.keys(override)) {
        out[r] = { ...base[r], ...override[r] };
    }
    return out;
}
