/**
 * Design Tokens for Etelios Design System
 * Central source of truth for colors, typography, spacing, and other design values
 */
export const tokens = {
    colors: {
        brand: {
            primary: '#2563EB',
            primaryHover: '#1E40AF',
            primaryLight: '#60A5FA',
        },
        semantic: {
            success: '#10B981',
            warning: '#F59E0B',
            error: '#EF4444',
            critical: '#DC2626',
            info: '#3B82F6',
        },
        status: {
            draft: '#9CA3AF',
            pending: '#F59E0B',
            assigned: '#3B82F6',
            accepted: '#8B5CF6',
            inProgress: '#10B981',
            onHold: '#F59E0B',
            completed: '#10B981',
            rejected: '#EF4444',
        },
        sla: {
            ok: '#10B981',
            preSla: '#F59E0B',
            breach: '#EF4444',
            extraDelay: '#DC2626',
        },
        performance: {
            excellent: '#10B981',
            good: '#3B82F6',
            average: '#F59E0B',
            poor: '#EF4444',
        },
    },
    radii: {
        sm: 4,
        md: 6,
        lg: 8,
        xl: 12,
        '2xl': 16,
        full: 9999,
    },
    font: {
        family: {
            sans: 'Inter, system-ui, sans-serif',
            mono: 'JetBrains Mono, ui-monospace, SFMono-Regular',
        },
    },
};
/**
 * Status color mappings for Tailwind classes
 */
export const statusColorMap = {
    DRAFT: { bg: 'bg-gray-100', text: 'text-gray-700' },
    PENDING_APPROVAL: { bg: 'bg-amber-100', text: 'text-amber-800' },
    ASSIGNED: { bg: 'bg-blue-100', text: 'text-blue-800' },
    ACCEPTED: { bg: 'bg-violet-100', text: 'text-violet-800' },
    IN_PROGRESS: { bg: 'bg-emerald-100', text: 'text-emerald-800' },
    ON_HOLD: { bg: 'bg-amber-100', text: 'text-amber-800' },
    BLOCKED: { bg: 'bg-rose-100', text: 'text-rose-900' },
    PENDING_REVIEW: { bg: 'bg-sky-100', text: 'text-sky-800' },
    COMPLETED: { bg: 'bg-emerald-100', text: 'text-emerald-800' },
    REOPENED: { bg: 'bg-orange-100', text: 'text-orange-900' },
    REJECTED: { bg: 'bg-red-100', text: 'text-red-800' },
    CANCELLED: { bg: 'bg-gray-200', text: 'text-gray-800' },
    ARCHIVED: { bg: 'bg-slate-200', text: 'text-slate-800' },
};
/**
 * SLA status color mappings
 */
export const slaColorMap = {
    OK: { bg: 'bg-emerald-500', text: 'text-emerald-700', light: 'bg-emerald-100', lightText: 'text-emerald-800' },
    PRE_SLA: { bg: 'bg-amber-500', text: 'text-amber-700', light: 'bg-amber-100', lightText: 'text-amber-800' },
    BREACH: { bg: 'bg-red-500', text: 'text-red-700', light: 'bg-red-100', lightText: 'text-red-800' },
    EXTRA_DELAY: { bg: 'bg-red-700', text: 'text-red-900', light: 'bg-red-100', lightText: 'text-red-900' },
};
/**
 * Performance tier color mappings
 */
export const performanceColorMap = {
    EXCELLENT: { bg: 'bg-emerald-100', text: 'text-emerald-800' },
    GOOD: { bg: 'bg-blue-100', text: 'text-blue-800' },
    AVERAGE: { bg: 'bg-amber-100', text: 'text-amber-800' },
    POOR: { bg: 'bg-red-100', text: 'text-red-800' },
};
