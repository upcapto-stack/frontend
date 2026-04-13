/**
 * Design Tokens for Etelios Design System
 * Central source of truth for colors, typography, spacing, and other design values
 */
export declare const tokens: {
    readonly colors: {
        readonly brand: {
            readonly primary: "#2563EB";
            readonly primaryHover: "#1E40AF";
            readonly primaryLight: "#60A5FA";
        };
        readonly semantic: {
            readonly success: "#10B981";
            readonly warning: "#F59E0B";
            readonly error: "#EF4444";
            readonly critical: "#DC2626";
            readonly info: "#3B82F6";
        };
        readonly status: {
            readonly draft: "#9CA3AF";
            readonly pending: "#F59E0B";
            readonly assigned: "#3B82F6";
            readonly accepted: "#8B5CF6";
            readonly inProgress: "#10B981";
            readonly onHold: "#F59E0B";
            readonly completed: "#10B981";
            readonly rejected: "#EF4444";
        };
        readonly sla: {
            readonly ok: "#10B981";
            readonly preSla: "#F59E0B";
            readonly breach: "#EF4444";
            readonly extraDelay: "#DC2626";
        };
        readonly performance: {
            readonly excellent: "#10B981";
            readonly good: "#3B82F6";
            readonly average: "#F59E0B";
            readonly poor: "#EF4444";
        };
    };
    readonly radii: {
        readonly sm: 4;
        readonly md: 6;
        readonly lg: 8;
        readonly xl: 12;
        readonly '2xl': 16;
        readonly full: 9999;
    };
    readonly font: {
        readonly family: {
            readonly sans: "Inter, system-ui, sans-serif";
            readonly mono: "JetBrains Mono, ui-monospace, SFMono-Regular";
        };
    };
};
/**
 * Status color mappings for Tailwind classes
 */
export declare const statusColorMap: {
    readonly DRAFT: {
        readonly bg: "bg-gray-100";
        readonly text: "text-gray-700";
    };
    readonly PENDING_APPROVAL: {
        readonly bg: "bg-amber-100";
        readonly text: "text-amber-800";
    };
    readonly ASSIGNED: {
        readonly bg: "bg-blue-100";
        readonly text: "text-blue-800";
    };
    readonly ACCEPTED: {
        readonly bg: "bg-violet-100";
        readonly text: "text-violet-800";
    };
    readonly IN_PROGRESS: {
        readonly bg: "bg-emerald-100";
        readonly text: "text-emerald-800";
    };
    readonly ON_HOLD: {
        readonly bg: "bg-amber-100";
        readonly text: "text-amber-800";
    };
    readonly BLOCKED: {
        readonly bg: "bg-rose-100";
        readonly text: "text-rose-900";
    };
    readonly PENDING_REVIEW: {
        readonly bg: "bg-sky-100";
        readonly text: "text-sky-800";
    };
    readonly COMPLETED: {
        readonly bg: "bg-emerald-100";
        readonly text: "text-emerald-800";
    };
    readonly REOPENED: {
        readonly bg: "bg-orange-100";
        readonly text: "text-orange-900";
    };
    readonly REJECTED: {
        readonly bg: "bg-red-100";
        readonly text: "text-red-800";
    };
    readonly CANCELLED: {
        readonly bg: "bg-gray-200";
        readonly text: "text-gray-800";
    };
    readonly ARCHIVED: {
        readonly bg: "bg-slate-200";
        readonly text: "text-slate-800";
    };
};
/**
 * SLA status color mappings
 */
export declare const slaColorMap: {
    readonly OK: {
        readonly bg: "bg-emerald-500";
        readonly text: "text-emerald-700";
        readonly light: "bg-emerald-100";
        readonly lightText: "text-emerald-800";
    };
    readonly PRE_SLA: {
        readonly bg: "bg-amber-500";
        readonly text: "text-amber-700";
        readonly light: "bg-amber-100";
        readonly lightText: "text-amber-800";
    };
    readonly BREACH: {
        readonly bg: "bg-red-500";
        readonly text: "text-red-700";
        readonly light: "bg-red-100";
        readonly lightText: "text-red-800";
    };
    readonly EXTRA_DELAY: {
        readonly bg: "bg-red-700";
        readonly text: "text-red-900";
        readonly light: "bg-red-100";
        readonly lightText: "text-red-900";
    };
};
/**
 * Performance tier color mappings
 */
export declare const performanceColorMap: {
    readonly EXCELLENT: {
        readonly bg: "bg-emerald-100";
        readonly text: "text-emerald-800";
    };
    readonly GOOD: {
        readonly bg: "bg-blue-100";
        readonly text: "text-blue-800";
    };
    readonly AVERAGE: {
        readonly bg: "bg-amber-100";
        readonly text: "text-amber-800";
    };
    readonly POOR: {
        readonly bg: "bg-red-100";
        readonly text: "text-red-800";
    };
};
