/**
 * Safe display helpers for attendance fields.
 * Backend may return checkIn/checkOut as objects e.g. { time, location, selfie }.
 * React cannot render objects as children; use these to get a string for display.
 */
/** Format an ISO or date-like value as readable time (e.g. "12:02" or "12:02 PM"). */
function formatTimeOnly(value) {
    const date = typeof value === 'number' ? new Date(value) : new Date(String(value));
    if (Number.isNaN(date.getTime()))
        return String(value);
    return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', hour12: true });
}
export function toDisplayTime(value) {
    if (value == null)
        return '';
    let raw = null;
    if (typeof value === 'string' || typeof value === 'number') {
        raw = typeof value === 'number' ? value : value;
    }
    else if (typeof value === 'object' && value !== null) {
        const o = value;
        const t = o.time ?? o.timestamp ?? o.date ?? o.value ?? o.checkIn ?? o.clockIn;
        if (t != null)
            raw = typeof t === 'number' ? t : String(t);
    }
    if (raw == null)
        return '';
    const s = String(raw);
    if (/^\d{4}-\d{2}-\d{2}T\d|^\d{13,}$/.test(s) || typeof raw === 'number')
        return formatTimeOnly(raw);
    return s;
}
export function toDisplayLocation(value) {
    if (value == null)
        return '';
    if (typeof value === 'string')
        return value;
    if (typeof value === 'object' && value !== null) {
        const o = value;
        if (typeof o.address === 'string')
            return o.address;
        if (typeof o.latitude === 'number' && typeof o.longitude === 'number')
            return `${o.latitude.toFixed(4)}, ${o.longitude.toFixed(4)}`;
        if (typeof o.lat === 'number' && typeof o.lng === 'number')
            return `${o.lat.toFixed(4)}, ${o.lng.toFixed(4)}`;
        if (typeof o.location === 'string')
            return o.location;
    }
    return '';
}
/**
 * Always returns a string safe to render in React. Use for any attendance field
 * (checkIn, checkOut, etc.) that might be string or object like { time, location, selfie }.
 */
export function safeAttendanceDisplay(value, fallback = '--') {
    const s = toDisplayTime(value);
    if (s !== '')
        return s;
    const loc = toDisplayLocation(value);
    if (loc !== '')
        return loc;
    if (value == null)
        return fallback;
    if (typeof value === 'string' || typeof value === 'number')
        return String(value);
    return fallback;
}
