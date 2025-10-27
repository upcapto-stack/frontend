'use client';

import { Suspense, lazy, ComponentType } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface LazyWrapperProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function LazyWrapper({ children, fallback }: LazyWrapperProps) {
  return (
    <Suspense fallback={fallback || <LazyFallback />}>
      {children}
    </Suspense>
  );
}

function LazyFallback() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-32 w-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

// Lazy load heavy components
export const LazyChart = lazy(() => import('@/components/charts/BarChart').then(module => ({ default: module.BarChart })));
export const LazyDataGrid = lazy(() => import('@/components/shared/DataGrid').then(module => ({ default: module.DataGrid })));
export const LazyEntityDrawer = lazy(() => import('@/components/shared/EntityDrawer').then(module => ({ default: module.EntityDrawer })));

// Higher-order component for lazy loading
export function withLazyLoading<T extends object>(
  Component: ComponentType<T>,
  fallback?: React.ReactNode
) {
  return function LazyComponent(props: T) {
    return (
      <LazyWrapper fallback={fallback}>
        <Component {...props} />
      </LazyWrapper>
    );
  };
}
