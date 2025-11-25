'use client'

import * as React from 'react'

/**
 * PageTransition component for smooth page transitions
 * Uses CSS transitions for better performance than Framer Motion in most cases
 * Can be replaced with Framer Motion if needed
 */
export interface PageTransitionProps {
  children: React.ReactNode
  className?: string
}

export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  className = '',
}) => {
  return (
    <main
      className={`h-full w-full animate-fade-in ${className}`}
      style={{
        animation: 'fadeIn 0.18s ease-out',
      }}
    >
      {children}
    </main>
  )
}

/**
 * Alternative implementation using Framer Motion (if installed)
 * Uncomment and use this if framer-motion is available
 */
/*
import { motion } from 'framer-motion'

export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  className = '',
}) => (
  <motion.main
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.18, ease: 'easeOut' }}
    className={`h-full w-full ${className}`}
  >
    {children}
  </motion.main>
)
*/

