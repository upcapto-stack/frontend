'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import { buttonVariants } from './button-variants';
const Button = React.forwardRef(({ className, variant, size, fullWidth, asChild = false, loading, leftIcon, rightIcon, disabled, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    const isDisabled = disabled || loading;
    // When asChild is true, we need to pass children directly to Slot
    // Slot will clone the child and merge props
    if (asChild) {
        return (_jsx(Comp, { className: cn(buttonVariants({ variant, size, fullWidth }), className), ref: ref, disabled: isDisabled, "aria-busy": loading, ...props, children: children }));
    }
    return (_jsxs(Comp, { className: cn(buttonVariants({ variant, size, fullWidth }), className), ref: ref, disabled: isDisabled, "aria-busy": loading, ...props, children: [loading ? (_jsx(Loader2, { className: "h-4 w-4 animate-spin", "aria-hidden": "true" })) : (leftIcon), _jsx("span", { className: cn(loading && 'opacity-80'), children: children }), rightIcon] }));
});
Button.displayName = 'Button';
export { Button };
