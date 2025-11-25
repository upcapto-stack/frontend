/**
 * Cross-Module Link Component
 * Link component for navigating between micro-frontends
 */
import React from 'react';
import { ModuleType } from '../../lib/cross-module-navigation';
interface CrossModuleLinkProps {
    module: ModuleType;
    href: string;
    children: React.ReactNode;
    className?: string;
    onClick?: (e: React.MouseEvent) => void;
}
export declare function CrossModuleLink({ module, href, children, className, onClick, }: CrossModuleLinkProps): import("react/jsx-runtime").JSX.Element;
export {};
