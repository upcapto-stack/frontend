import { ComponentType, ReactElement } from 'react';
/**
 * Lazy load component with Suspense wrapper
 */
export declare function useLazyLoad<T extends ComponentType<any>>(importFn: () => Promise<{
    default: T;
}>): (props: any) => ReactElement;
/**
 * Preload component for better UX
 */
export declare function preloadComponent(importFn: () => Promise<any>): void;
