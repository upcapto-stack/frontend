'use client';

import { lazy, ComponentType, Suspense, ReactElement, createElement } from 'react';

/**
 * Lazy load component with Suspense wrapper
 */
export function useLazyLoad<T extends ComponentType<any>>(
  importFn: () => Promise<{ default: T }>
): (props: any) => ReactElement {
  const LazyComponent = lazy(importFn);
  
  const fallback = createElement('div', { className: 'flex items-center justify-center p-8' },
    createElement('div', { className: 'animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600' })
  );
  
  return (props: any): ReactElement => {
    return createElement(Suspense, { fallback },
      createElement(LazyComponent, props)
    );
  };
}

/**
 * Preload component for better UX
 */
export function preloadComponent(importFn: () => Promise<any>) {
  if (typeof window !== 'undefined') {
    // Preload on hover or when likely to be needed
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'script';
    importFn();
  }
}

