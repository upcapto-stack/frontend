/**
 * Work mode & attendance policy enums — aligned with HR onboarding + attendance services.
 * See docs: ONBOARDING_ROSTER_ATTENDANCE_FRONTEND.md
 */
export declare const WORK_MODES: readonly ["STORE_BOUND", "BACKOFFICE", "ROAMING"];
export type WorkMode = (typeof WORK_MODES)[number];
export declare const ATTENDANCE_POLICIES: readonly ["STRICT_GEOFENCE", "NO_GEOFENCE", "FLEXI_SHIFT"];
export type AttendancePolicy = (typeof ATTENDANCE_POLICIES)[number];
export declare const WORK_MODE_LABELS: Record<WorkMode, string>;
export declare const ATTENDANCE_POLICY_LABELS: Record<AttendancePolicy, string>;
/**
 * HR `resolveAttendanceConfig`: backoffice/office without explicit enums → BACKOFFICE + NO_GEOFENCE;
 * otherwise defaults STORE_BOUND + STRICT_GEOFENCE.
 */
export declare function resolveAttendanceDefaultsFromStoreId(storeId: string | null | undefined): {
    workMode: WorkMode;
    attendancePolicy: AttendancePolicy;
};
/** Mirrors attendance-service `isNonStoreBound` for UX copy (not for server validation). */
export declare function isNonStoreBoundProfile(input: {
    workMode?: string | null;
    attendancePolicy?: string | null;
    storeId?: string | null;
}): boolean;
export declare function attendanceClockInUxHint(input: {
    workMode?: string | null;
    attendancePolicy?: string | null;
    storeId?: string | null;
}): string;
export declare function parseWorkMode(raw: unknown): WorkMode | '';
export declare function parseAttendancePolicy(raw: unknown): AttendancePolicy | '';
