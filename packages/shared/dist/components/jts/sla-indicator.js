'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../../utils/cn';
import { slaColorMap } from '../../design/tokens';
/**
 * Computes SLA state based on due date and SLA minutes
 */
function computeSlaState(dueAt, slaMinutes, now) {
    const nowTime = now.getTime();
    const dueTime = dueAt.getTime();
    const timeDiffMs = dueTime - nowTime;
    const timeDiffMinutes = Math.floor(timeDiffMs / (1000 * 60));
    const totalMinutes = slaMinutes;
    const remainingMinutes = timeDiffMinutes;
    let status = 'OK';
    if (remainingMinutes < 0) {
        // Breached
        const breachMinutes = Math.abs(remainingMinutes);
        if (breachMinutes > slaMinutes) {
            status = 'EXTRA_DELAY';
        }
        else {
            status = 'BREACH';
        }
    }
    else if (remainingMinutes <= slaMinutes * 0.2) {
        // Within 20% of SLA - pre-SLA warning
        status = 'PRE_SLA';
    }
    const percentageRemaining = Math.max(0, Math.min(100, (remainingMinutes / totalMinutes) * 100));
    return {
        status,
        percentageRemaining,
        timeDiffMinutes,
    };
}
/**
 * Formats duration in minutes to human-readable string
 */
function formatDuration(minutes) {
    const absMinutes = Math.abs(minutes);
    if (absMinutes < 60) {
        return `${absMinutes}m`;
    }
    const hours = Math.floor(absMinutes / 60);
    const mins = absMinutes % 60;
    if (mins === 0) {
        return `${hours}h`;
    }
    return `${hours}h ${mins}m`;
}
/**
 * Gets text color class for SLA status
 */
function getSlaTextColor(status) {
    switch (status) {
        case 'OK':
            return 'text-emerald-700';
        case 'PRE_SLA':
            return 'text-amber-700';
        case 'BREACH':
            return 'text-red-700';
        case 'EXTRA_DELAY':
            return 'text-red-900';
        default:
            return 'text-gray-700';
    }
}
/**
 * SLA Indicator component with progress bar
 */
export const SLAIndicator = ({ dueAt, slaMinutes, now = new Date(), }) => {
    const { status, percentageRemaining, timeDiffMinutes } = computeSlaState(dueAt, slaMinutes, now);
    return (_jsxs("div", { className: "space-y-1", children: [_jsxs("div", { className: "flex items-center justify-between text-xs", children: [_jsx("span", { className: "text-gray-600", children: "SLA" }), _jsxs("span", { className: getSlaTextColor(status), children: [status === 'OK' && `⏰ ${formatDuration(timeDiffMinutes)} remaining`, status === 'PRE_SLA' &&
                                `⚠️ ${formatDuration(timeDiffMinutes)} remaining`, status === 'BREACH' &&
                                `🚨 Breached by ${formatDuration(-timeDiffMinutes)}`, status === 'EXTRA_DELAY' &&
                                `🔥 Extra delay: ${formatDuration(-timeDiffMinutes)}`] })] }), _jsx("div", { className: "h-1.5 rounded-full bg-gray-200 overflow-hidden", children: _jsx("div", { className: cn('h-full rounded-full transition-all', status === 'OK' && 'bg-emerald-500', status === 'PRE_SLA' && 'bg-amber-500', status === 'BREACH' && 'bg-red-500', status === 'EXTRA_DELAY' && 'bg-red-700'), style: {
                        width: `${Math.max(0, Math.min(100, percentageRemaining))}%`,
                    } }) })] }));
};
/**
 * SLA Chip component for displaying SLA status as a badge
 */
export const SLAChip = ({ status, size = 'sm' }) => {
    const { light, lightText } = slaColorMap[status];
    const darkColors = {
        OK: 'dark:bg-emerald-900/50 dark:text-emerald-200',
        PRE_SLA: 'dark:bg-amber-900/50 dark:text-amber-200',
        BREACH: 'dark:bg-red-900/50 dark:text-red-200',
        EXTRA_DELAY: 'dark:bg-red-900/70 dark:text-red-100',
    };
    return (_jsxs("span", { className: cn('inline-flex items-center rounded-full font-medium', size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm', light, lightText, darkColors[status]), children: [status === 'OK' && '✓ OK', status === 'PRE_SLA' && '⚠ Pre-SLA', status === 'BREACH' && '🚨 Breach', status === 'EXTRA_DELAY' && '🔥 Extra Delay'] }));
};
