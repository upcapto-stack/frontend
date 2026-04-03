import { ArrowLeft, ArrowRight, Key, Tablet, Home, Check, Key as KeyIcon, Tablet as TabletIcon, Home as HomeIcon, Check as CheckIcon } from 'lucide-react'
import {
  BREAKPOINTS,
  getCurrentBreakpoint,
  isMobile,
  isTablet,
  isDesktop,
  getDeviceType,
  isTouchDevice,
  getOrientation,
  getResponsiveValue,
  getViewportSize,
  getSafeAreaInsets,
} from './responsive'

/**
 * Accessibility (A11y) Utilities
 * ARIA labels, keyboard navigation, screen reader support
 */

// Focus trap for modals/drawers
export class FocusTrap {
  private element: HTMLElement
  private firstFocusableElement: HTMLElement | null = null
  private lastFocusableElement: HTMLElement | null = null
  private previousActiveElement: HTMLElement | null = null

  constructor(element: HTMLElement) {
    this.element = element
    this.updateFocusableElements()
  }

  private updateFocusableElements(): void {
    const focusableSelectors = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(', ')

    const focusableElements = this.element.querySelectorAll<HTMLElement>(focusableSelectors)
    
    if (focusableElements.length > 0) {
      this.firstFocusableElement = focusableElements[0]
      this.lastFocusableElement = focusableElements[focusableElements.length - 1]
    }
  }

  activate(): void {
    this.previousActiveElement = document.activeElement as HTMLElement
    this.firstFocusableElement?.focus()

    document.addEventListener('keydown', this.handleKeyDown)
  }

  deactivate(): void {
    document.removeEventListener('keydown', this.handleKeyDown)
    this.previousActiveElement?.focus()
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (e.key !== 'Tab') return

    if (e.shiftKey) {
      // Shift + Tab
      if (document.activeElement === this.firstFocusableElement) {
        e.preventDefault()
        this.lastFocusableElement?.focus()
      }
    } else {
      // Tab
      if (document.activeElement === this.lastFocusableElement) {
        e.preventDefault()
        this.firstFocusableElement?.focus()
      }
    }
  }
}

// Keyboard shortcuts manager
export class KeyboardShortcuts {
  private shortcuts: Map<string, (e: KeyboardEvent) => void> = new Map()

  register(key: string, callback: (e: KeyboardEvent) => void): void {
    this.shortcuts.set(key.toLowerCase(), callback)
  }

  unregister(key: string): void {
    this.shortcuts.delete(key.toLowerCase())
  }

  activate(): void {
    document.addEventListener('keydown', this.handleKeyDown)
  }

  deactivate(): void {
    document.removeEventListener('keydown', this.handleKeyDown)
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    const key = this.getKeyCombo(e)
    const callback = this.shortcuts.get(key)
    
    if (callback) {
      e.preventDefault()
      callback(e)
    }
  }

  private getKeyCombo(e: KeyboardEvent): string {
    const parts: string[] = []
    
    if (e.ctrlKey) parts.push('ctrl')
    if (e.altKey) parts.push('alt')
    if (e.shiftKey) parts.push('shift')
    if (e.metaKey) parts.push('meta')
    
    parts.push(e.key.toLowerCase())
    
    return parts.join('+')
  }
}

// ARIA announcer for screen readers
export class AriaAnnouncer {
  private element: HTMLElement | null = null

  constructor() {
    if (typeof document !== 'undefined') {
      this.element = document.createElement('div')
      this.element.setAttribute('aria-live', 'polite')
      this.element.setAttribute('aria-atomic', 'true')
      this.element.className = 'sr-only'
      document.body.appendChild(this.element)
    }
  }

  announce(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
    if (!this.element) return

    this.element.setAttribute('aria-live', priority)
    this.element.textContent = message
    
    // Clear after 1 second
    setTimeout(() => {
      if (this.element) this.element.textContent = ''
    }, 1000)
  }

  destroy(): void {
    if (this.element) {
      document.body.removeChild(this.element)
      this.element = null
    }
  }
}

// Skip to content link
export function addSkipToContent(): void {
  if (typeof document === 'undefined') return

  const skipLink = document.createElement('a')
  skipLink.href = '#main-content'
  skipLink.textContent = 'Skip to main content'
  skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded'
  
  document.body.insertBefore(skipLink, document.body.firstChild)
}

// ARIA helpers
export const aria = {
  // Generate unique ID for ARIA relationships
  generateId: (prefix: string = 'aria'): string => {
    return `${prefix}-${Math.random().toString(36).substr(2, 9)}`
  },

  // Label helpers
  label: (text: string) => ({ 'aria-label': text }),
  labelledBy: (id: string) => ({ 'aria-labelledby': id }),
  describedBy: (id: string) => ({ 'aria-describedby': id }),

  // State helpers
  expanded: (isExpanded: boolean) => ({ 'aria-expanded': isExpanded }),
  selected: (isSelected: boolean) => ({ 'aria-selected': isSelected }),
  checked: (isChecked: boolean) => ({ 'aria-checked': isChecked }),
  disabled: (isDisabled: boolean) => ({ 'aria-disabled': isDisabled }),
  hidden: (isHidden: boolean) => ({ 'aria-hidden': isHidden }),
  pressed: (isPressed: boolean) => ({ 'aria-pressed': isPressed }),

  // Live region helpers
  live: (priority: 'off' | 'polite' | 'assertive') => ({ 'aria-live': priority }),
  atomic: (isAtomic: boolean) => ({ 'aria-atomic': isAtomic }),
  relevant: (value: string) => ({ 'aria-relevant': value }),

  // Relationship helpers
  controls: (id: string) => ({ 'aria-controls': id }),
  owns: (id: string) => ({ 'aria-owns': id }),
  flowTo: (id: string) => ({ 'aria-flowto': id }),

  // Role helpers
  role: (role: string) => ({ role }),
}

// Color contrast checker (WCAG AA compliance)
export function checkColorContrast(
  foreground: string,
  background: string
): { ratio: number; passes: boolean } {
  const getLuminance = (hex: string): number => {
    const rgb = parseInt(hex.slice(1), 16)
    const r = (rgb >> 16) & 0xff
    const g = (rgb >> 8) & 0xff
    const b = (rgb >> 0) & 0xff

    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
    })

    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
  }

  const l1 = getLuminance(foreground)
  const l2 = getLuminance(background)

  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)

  return {
    ratio: Math.round(ratio * 100) / 100,
    passes: ratio >= 4.5, // WCAG AA standard
  }
}

// Screen reader only class
export const srOnly = 'sr-only absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0'

// Focus visible class
export const focusVisible = 'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'

// Keyboard navigation helper
export function handleArrowNavigation(
  e: KeyboardEvent,
  items: HTMLElement[],
  currentIndex: number
): number {
  let newIndex = currentIndex

  switch (e.key) {
    case 'ArrowDown':
    case 'ArrowRight':
      e.preventDefault()
      newIndex = (currentIndex + 1) % items.length
      break
    case 'ArrowUp':
    case 'ArrowLeft':
      e.preventDefault()
      newIndex = (currentIndex - 1 + items.length) % items.length
      break
    case 'Home':
      e.preventDefault()
      newIndex = 0
      break
    case 'End':
      e.preventDefault()
      newIndex = items.length - 1
      break
  }

  items[newIndex]?.focus()
  return newIndex
}

// Announce to screen reader
const announcer = new AriaAnnouncer()

export function announce(message: string, priority: 'polite' | 'assertive' = 'polite'): void {
  announcer.announce(message, priority)
}

// Export all
export default {
  BREAKPOINTS,
  getCurrentBreakpoint,
  isMobile,
  isTablet,
  isDesktop,
  getDeviceType,
  isTouchDevice,
  getOrientation,
  getResponsiveValue,
  getViewportSize,
  getSafeAreaInsets,
  FocusTrap,
  KeyboardShortcuts,
  AriaAnnouncer,
  aria,
  checkColorContrast,
  srOnly,
  focusVisible,
  handleArrowNavigation,
  announce,
}
