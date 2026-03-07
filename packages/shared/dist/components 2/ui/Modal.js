'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { X } from 'lucide-react';
export const Modal = ({ isOpen, onClose, title, children, size = 'md', showCloseButton = true, closeOnOverlayClick = true, footer }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        }
        else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);
    if (!isOpen)
        return null;
    const sizeClasses = {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl',
        full: 'max-w-full mx-4'
    };
    return (_jsxs("div", { className: "fixed inset-0 z-50 overflow-y-auto", children: [_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 transition-opacity", onClick: closeOnOverlayClick ? onClose : undefined }), _jsx("div", { className: "flex min-h-full items-center justify-center p-4", children: _jsxs("div", { className: `
            relative w-full ${sizeClasses[size]}
            bg-white/10 backdrop-blur-sm 
            rounded-lg shadow-xl 
            transform transition-all
          `, onClick: (e) => e.stopPropagation(), children: [(title || showCloseButton) && (_jsxs("div", { className: "flex items-center justify-between p-6 border-b border-white/20", children: [title && (_jsx("h3", { className: "text-xl font-semibold text-white", children: title })), showCloseButton && (_jsx("button", { onClick: onClose, className: "text-gray-200 hover:text-gray-300 dark:hover:text-gray-200 focus:outline-none", children: _jsx(X, { className: "h-6 w-6" }) }))] })), _jsx("div", { className: "p-6", children: children }), footer && (_jsx("div", { className: "flex items-center justify-end space-x-3 p-6 border-t border-white/20", children: footer }))] }) })] }));
};
