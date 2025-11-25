'use client';

import { useEffect } from 'react';
import { registerServiceWorker } from '@etelios/shared/lib/service-worker';

/**
 * Service Worker Registration Component
 * Registers service worker on client side
 */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    // Only register in production
    if (process.env.NODE_ENV === 'production' && 
        process.env.NEXT_PUBLIC_ENABLE_SERVICE_WORKER !== 'false') {
      registerServiceWorker();
    }
  }, []);

  return null;
}

