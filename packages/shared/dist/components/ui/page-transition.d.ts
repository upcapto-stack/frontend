import * as React from 'react';
/**
 * PageTransition component for smooth page transitions
 * Uses CSS transitions for better performance than Framer Motion in most cases
 * Can be replaced with Framer Motion if needed
 */
export interface PageTransitionProps {
    children: React.ReactNode;
    className?: string;
}
export declare const PageTransition: React.FC<PageTransitionProps>;
/**
 * Alternative implementation using Framer Motion (if installed)
 * Uncomment and use this if framer-motion is available
 */
