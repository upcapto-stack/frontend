/**
 * Sentry Configuration
 * Initialize Sentry for error tracking and performance monitoring
 */
export function initSentry() {
    if (typeof window === 'undefined') {
        return; // Server-side, skip
    }
    const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
    if (!dsn) {
        console.warn('Sentry DSN not configured');
        return;
    }
    // Dynamic import to avoid bundling Sentry in development
    if (process.env.NODE_ENV === 'production') {
        import('@sentry/nextjs').then((Sentry) => {
            Sentry.init({
                dsn,
                environment: process.env.NODE_ENV,
                tracesSampleRate: 0.1, // 10% of transactions
                replaysSessionSampleRate: 0.1, // 10% of sessions
                replaysOnErrorSampleRate: 1.0, // 100% of error sessions
                integrations: [
                    // @ts-ignore - Sentry types may vary
                    Sentry.BrowserTracing && new Sentry.BrowserTracing(),
                    // @ts-ignore - Sentry types may vary
                    Sentry.Replay && new Sentry.Replay(),
                ].filter(Boolean),
                beforeSend(event, hint) {
                    // Filter out known non-critical errors
                    if (event.exception) {
                        const error = hint.originalException;
                        if (error instanceof Error) {
                            // Ignore network errors
                            if (error.message.includes('NetworkError') ||
                                error.message.includes('Failed to fetch')) {
                                return null;
                            }
                        }
                    }
                    return event;
                },
            });
        }).catch(() => {
            console.warn('Failed to load Sentry');
        });
    }
}
// Auto-initialize in browser
if (typeof window !== 'undefined') {
    initSentry();
}
