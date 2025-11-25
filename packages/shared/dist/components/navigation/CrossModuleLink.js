/**
 * Cross-Module Link Component
 * Link component for navigating between micro-frontends
 */
'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { navigateToModule } from '../../lib/cross-module-navigation';
export function CrossModuleLink({ module, href, children, className, onClick, }) {
    const handleClick = (e) => {
        if (onClick) {
            onClick(e);
        }
        // Prevent default navigation
        e.preventDefault();
        // Navigate to module
        navigateToModule(module, href);
    };
    return (_jsx("a", { href: href, onClick: handleClick, className: className, children: children }));
}
