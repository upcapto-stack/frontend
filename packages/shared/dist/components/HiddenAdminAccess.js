'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect, useRef } from 'react';
import { buildModuleUrl } from '../lib/cross-module-navigation';
import { getAccessToken } from '../lib/auth/tokenManager';
const PASSKEY = 'kadarkhan@';
const HOLD_DURATION = 5000; // 5 seconds in milliseconds
export function HiddenAdminAccess() {
    const [showPasskeyDialog, setShowPasskeyDialog] = useState(false);
    const [passkey, setPasskey] = useState('');
    const [error, setError] = useState('');
    const [holdProgress, setHoldProgress] = useState(0);
    const spacebarStartTimeRef = useRef(null);
    const progressIntervalRef = useRef(null);
    const isHoldingRef = useRef(false);
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Only trigger on spacebar and if not already holding and dialog not open
            // Also check if user is not in an input field
            const target = e.target;
            const isInputField = target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.isContentEditable ||
                target.closest('input') ||
                target.closest('textarea');
            if (e.code === 'Space' && !isHoldingRef.current && !showPasskeyDialog && !isInputField) {
                // Prevent default spacebar behavior (scrolling) when tracking hold
                e.preventDefault();
                // Start tracking hold
                isHoldingRef.current = true;
                spacebarStartTimeRef.current = Date.now();
                setHoldProgress(0);
                // Update progress every 50ms for smooth animation
                progressIntervalRef.current = setInterval(() => {
                    if (spacebarStartTimeRef.current) {
                        const elapsed = Date.now() - spacebarStartTimeRef.current;
                        const progress = Math.min((elapsed / HOLD_DURATION) * 100, 100);
                        setHoldProgress(progress);
                        if (elapsed >= HOLD_DURATION) {
                            // 5 seconds completed - show passkey dialog
                            clearInterval(progressIntervalRef.current);
                            setShowPasskeyDialog(true);
                            setHoldProgress(0);
                            isHoldingRef.current = false;
                        }
                    }
                }, 50);
            }
        };
        const handleKeyUp = (e) => {
            if (e.code === 'Space' && isHoldingRef.current) {
                e.preventDefault();
                // Reset if spacebar is released before 5 seconds
                if (progressIntervalRef.current) {
                    clearInterval(progressIntervalRef.current);
                }
                setHoldProgress(0);
                isHoldingRef.current = false;
                spacebarStartTimeRef.current = null;
            }
        };
        // Touch events for mobile devices (long press on screen)
        let touchStartTime = null;
        let touchTimer = null;
        const handleTouchStart = (e) => {
            // Only trigger if touching empty space (not on interactive elements)
            const target = e.target;
            if (target.tagName === 'INPUT' ||
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') ||
                target.closest('a') ||
                target.closest('input')) {
                return;
            }
            touchStartTime = Date.now();
            setHoldProgress(0);
            touchTimer = setInterval(() => {
                if (touchStartTime) {
                    const elapsed = Date.now() - touchStartTime;
                    const progress = Math.min((elapsed / HOLD_DURATION) * 100, 100);
                    setHoldProgress(progress);
                    if (elapsed >= HOLD_DURATION) {
                        // 5 seconds completed - show passkey dialog
                        if (touchTimer)
                            clearInterval(touchTimer);
                        setShowPasskeyDialog(true);
                        setHoldProgress(0);
                        touchStartTime = null;
                    }
                }
            }, 50);
        };
        const handleTouchEnd = () => {
            if (touchTimer) {
                clearInterval(touchTimer);
            }
            setHoldProgress(0);
            touchStartTime = null;
        };
        // Add event listeners
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        window.addEventListener('touchend', handleTouchEnd);
        window.addEventListener('touchcancel', handleTouchEnd);
        // Cleanup
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchend', handleTouchEnd);
            window.removeEventListener('touchcancel', handleTouchEnd);
            if (progressIntervalRef.current) {
                clearInterval(progressIntervalRef.current);
            }
            if (touchTimer) {
                clearInterval(touchTimer);
            }
        };
    }, [showPasskeyDialog]);
    const handlePasskeySubmit = (e) => {
        e.preventDefault();
        setError('');
        if (passkey === PASSKEY) {
            const token = typeof window !== 'undefined' ? getAccessToken() : null;
            if (!token || token.length < 20 || token.includes('mock')) {
                setError('Shell par pehle login karein — Admin MFE ke liye access token chahiye.');
                setPasskey('');
                return;
            }
            // Same-origin token shell → Admin MFE: cross-port needs _auth_code (see admin-mfe middleware).
            const withAuth = (base) => {
                const u = base.includes('?') ? `${base}&` : `${base}?`;
                return `${u}_auth_code=${encodeURIComponent(token)}`;
            };
            const adminUrl = buildModuleUrl('admin', '/super-admin');
            if (adminUrl && adminUrl.trim() !== '') {
                window.location.href = withAuth(adminUrl);
            }
            else {
                const isProduction = process.env.NODE_ENV === 'production' || process.env.NEXT_PUBLIC_APP_ENV === 'production';
                if (isProduction) {
                    setError('Admin MFE URL is not configured. Set NEXT_PUBLIC_ADMIN_MFE_URL (or build fails to resolve admin module URL).');
                    console.error('❌ NEXT_PUBLIC_ADMIN_MFE_URL is not set in production.');
                }
                else {
                    const adminMfeUrl = process.env.NEXT_PUBLIC_ADMIN_MFE_URL || 'http://localhost:3006';
                    window.location.href = withAuth(`${adminMfeUrl.replace(/\/+$/, '')}/super-admin`);
                }
            }
        }
        else {
            setError('Invalid passkey. Please try again.');
            setPasskey('');
        }
    };
    const handleClose = () => {
        setShowPasskeyDialog(false);
        setPasskey('');
        setError('');
    };
    return (_jsxs(_Fragment, { children: [holdProgress > 0 && holdProgress < 100 && (_jsx("div", { className: "fixed top-4 right-4 z-[99999] bg-black/80 text-white px-4 py-2 rounded-lg shadow-lg", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-32 h-2 bg-gray-700 rounded-full overflow-hidden", children: _jsx("div", { className: "h-full bg-blue-500 transition-all duration-50", style: { width: `${holdProgress}%` } }) }), _jsxs("span", { className: "text-sm font-medium", children: [Math.round(holdProgress / 100 * 5), "s"] })] }) })), showPasskeyDialog && (_jsx("div", { className: "fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm", style: { zIndex: 999999 }, children: _jsxs("div", { className: "bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 w-full max-w-md mx-4 relative", style: { zIndex: 1000000 }, children: [_jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900 dark:text-white", children: "\uD83D\uDD10 Admin Access" }), _jsx("button", { onClick: handleClose, className: "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors", children: _jsx("svg", { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }) }) })] }), _jsx("p", { className: "text-gray-600 dark:text-gray-400 mb-4", children: "Enter passkey to access Super Admin Dashboard" }), _jsxs("form", { onSubmit: handlePasskeySubmit, children: [_jsxs("div", { className: "mb-4", children: [_jsx("input", { type: "password", value: passkey, onChange: (e) => {
                                                setPasskey(e.target.value);
                                                setError('');
                                            }, placeholder: "Enter passkey...", className: "w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400", autoFocus: true }), error && (_jsx("p", { className: "mt-2 text-sm text-red-600 dark:text-red-400", children: error }))] }), _jsxs("div", { className: "flex gap-3", children: [_jsx("button", { type: "button", onClick: handleClose, className: "flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors", children: "Cancel" }), _jsx("button", { type: "submit", className: "flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium", children: "Access" })] })] })] }) }))] }));
}
