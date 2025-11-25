/**
 * Cross-Module Link Component
 * Link component for navigating between micro-frontends
 */

'use client'

import React from 'react'
import Link from 'next/link'
import { navigateToModule, ModuleType } from '../../lib/cross-module-navigation'

interface CrossModuleLinkProps {
  module: ModuleType
  href: string
  children: React.ReactNode
  className?: string
  onClick?: (e: React.MouseEvent) => void
}

export function CrossModuleLink({
  module,
  href,
  children,
  className,
  onClick,
}: CrossModuleLinkProps) {
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick(e)
    }
    
    // Prevent default navigation
    e.preventDefault()
    
    // Navigate to module
    navigateToModule(module, href)
  }

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}

