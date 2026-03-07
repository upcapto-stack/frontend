'use client';
import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
/**
 * Client-side only TenantProvider wrapper
 * Prevents SSR/build-time errors by only rendering on client
 */
import { useEffect, useState } from 'react';
import { TenantProvider } from './TenantContext';
export function ClientTenantProvider(props) {
    const [isClient, setIsClient] = useState(false);
    useEffect(() => {
        setIsClient(true);
    }, []);
    // During SSR/build, render children without TenantProvider
    if (!isClient) {
        return _jsx(_Fragment, { children: props.children });
    }
    // On client, render with TenantProvider
    return _jsx(TenantProvider, { ...props });
}
