'use client';
import { lazy, Suspense, createElement } from 'react';
/**
 * Lazy load component with Suspense wrapper
 */
export function useLazyLoad(importFn) {
    const LazyComponent = lazy(importFn);
    const fallback = createElement('div', { className: 'flex items-center justify-center p-8' }, createElement('div', { className: 'animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600' }));
    return (props) => {
        return createElement(Suspense, { fallback }, createElement(LazyComponent, props));
    };
}
/**
 * Preload component for better UX
 */
export function preloadComponent(importFn) {
    if (typeof window !== 'undefined') {
        // Preload on hover or when likely to be needed
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.as = 'script';
        importFn();
    }
}
