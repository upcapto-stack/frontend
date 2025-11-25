'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Component } from 'react';
export class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }
    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }
    componentDidCatch(error, errorInfo) {
        // Log to error tracking service
        if (this.props.onError) {
            this.props.onError(error, errorInfo);
        }
        // Log to console in development
        if (process.env.NODE_ENV === 'development') {
            console.error('ErrorBoundary caught an error:', error, errorInfo);
        }
        // Send to Sentry in production
        if (process.env.NODE_ENV === 'production' && typeof window !== 'undefined') {
            const Sentry = window.Sentry;
            if (Sentry) {
                Sentry.captureException(error, {
                    contexts: {
                        react: {
                            componentStack: errorInfo.componentStack,
                        },
                    },
                });
            }
        }
    }
    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }
            return (_jsx("div", { className: "flex flex-col items-center justify-center min-h-[400px] p-8", children: _jsxs("div", { className: "text-center", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900 dark:text-white mb-4", children: "Something went wrong" }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mb-6", children: this.state.error?.message || 'An unexpected error occurred' }), _jsx("button", { onClick: () => {
                                this.setState({ hasError: false, error: null });
                                window.location.reload();
                            }, className: "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors", children: "Reload Page" })] }) }));
        }
        return this.props.children;
    }
}
