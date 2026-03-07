/**
 * Safe display helpers for attendance fields.
 * Backend may return checkIn/checkOut as objects e.g. { time, location, selfie }.
 * React cannot render objects as children; use these to get a string for display.
 */
export declare function toDisplayTime(value: unknown): string;
export declare function toDisplayLocation(value: unknown): string;
/**
 * Always returns a string safe to render in React. Use for any attendance field
 * (checkIn, checkOut, etc.) that might be string or object like { time, location, selfie }.
 */
export declare function safeAttendanceDisplay(value: unknown, fallback?: string): string;
