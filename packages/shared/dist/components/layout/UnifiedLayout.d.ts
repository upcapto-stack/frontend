/**
 * Unified Layout Component
 * Consistent layout wrapper for all modules
 */
import React from 'react';
import { ModuleType } from '../../lib/cross-module-navigation';
interface UnifiedLayoutProps {
    children: React.ReactNode;
    module?: ModuleType;
    title?: string;
    className?: string;
    showSidebar?: boolean;
}
export declare function UnifiedLayout({ children, module, title, className, showSidebar }: UnifiedLayoutProps): import("react/jsx-runtime").JSX.Element;
export {};
